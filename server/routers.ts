import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { createSavedScenario, createSimulation, deleteSavedScenario, deleteSimulation, getSimulationById, getUserSettings, listSavedScenarios, listSimulations, upsertUser, upsertUserSettings } from "./db";
import { simulateScenario } from "../shared/simulation";
import { generateOptionalExplanation } from "./services/aiService";

const category = z.enum(["finance", "education", "career", "health", "productivity", "personal", "custom"]);
const inputs = z.object({
  initialAmount: z.number().min(0).optional(),
  monthlyContribution: z.number().min(0).optional(),
  annualReturn: z.number().min(-20).max(100).optional(),
  inflation: z.number().min(0).max(30).optional(),
  volatility: z.number().min(0).max(100).optional(),
  hoursPerDay: z.number().min(0).max(24).optional(),
  daysPerWeek: z.number().min(0).max(7).optional(),
  additionalHours: z.number().min(0).max(24).optional(),
  activityMinutes: z.number().min(0).max(1440).optional(),
  activitiesPerWeek: z.number().min(0).max(21).optional(),
  consistency: z.number().min(0).max(100).optional(),
  weeklyHours: z.number().min(0).max(168).optional(),
  startingSkill: z.number().min(0).max(100).optional(),
  externalDependence: z.number().min(0).max(100).optional(),
  durationYears: z.number().int().min(1).max(50),
  frequency: z.enum(["daily", "weekly", "monthly", "yearly"]).optional(),
});

const simulationInput = z.object({
  title: z.string().trim().min(2).max(180),
  category,
  scenario: z.string().trim().min(4).max(1000),
  inputs,
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  profile: router({
    updateName: protectedProcedure.input(z.object({ name: z.string().trim().min(2).max(80) })).mutation(async ({ ctx, input }) => {
      await upsertUser({ openId: ctx.user.openId, name: input.name });
      return { success: true, data: { name: input.name } } as const;
    }),
  }),
  settings: router({
    get: protectedProcedure.query(async ({ ctx }) => ({ success: true, data: (await getUserSettings(ctx.user.id)) ?? { userId: ctx.user.id, theme: "light", llmEnabled: false } })),
    update: protectedProcedure.input(z.object({ theme: z.enum(["light", "dark"]), llmEnabled: z.boolean() })).mutation(async ({ ctx, input }) => ({ success: true, data: await upsertUserSettings({ userId: ctx.user.id, theme: input.theme, llmEnabled: input.llmEnabled }) })),
  }),
  simulations: router({
    calculate: publicProcedure.input(simulationInput).query(({ input }) => ({ success: true, data: simulateScenario(input) })),
    create: protectedProcedure.input(simulationInput).mutation(async ({ ctx, input }) => {
      const result = simulateScenario(input);
      const row = await createSimulation({ userId: ctx.user.id, title: input.title, category: input.category, scenario: input.scenario, inputs: input.inputs, assumptions: result.assumptions, results: result, riskLevel: result.riskLevel, confidence: result.confidenceScore, recommendations: result.recommendations });
      return { success: true, data: row, result } as const;
    }),
    list: protectedProcedure.query(async ({ ctx }) => ({ success: true, data: await listSimulations(ctx.user.id) })),
    get: protectedProcedure.input(z.object({ id: z.number().int().positive() })).query(async ({ ctx, input }) => {
      const row = await getSimulationById(ctx.user.id, input.id);
      if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Simulation not found" });
      return { success: true, data: row } as const;
    }),
    delete: protectedProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
      await deleteSimulation(ctx.user.id, input.id);
      return { success: true, data: { deleted: true } } as const;
    }),
    stats: protectedProcedure.query(async ({ ctx }) => {
      const rows = await listSimulations(ctx.user.id);
      const financeCount = rows.filter((row) => row.category === "finance").length;
      const averageRisk = rows.length ? Math.round(rows.reduce((sum, row) => sum + ({ LOW: 20, MODERATE: 50, HIGH: 80 }[row.riskLevel] ?? 50), 0) / rows.length) : 0;
      return { success: true, data: { total: rows.length, finance: financeCount, averageRisk, recent: rows.slice(0, 5) } } as const;
    }),
    explain: protectedProcedure.input(z.object({ enabled: z.boolean(), scenario: z.string().min(4).max(1000), category: z.string().max(80), expectedOutcome: z.string().max(240), riskLevel: z.string().max(20), confidence: z.string().max(80), recommendations: z.array(z.string().max(400)).max(8) })).mutation(async ({ input }) => ({ success: true, data: { enabled: input.enabled, text: await generateOptionalExplanation(input) } })),
  }),
  saved: router({
    list: protectedProcedure.query(async ({ ctx }) => ({ success: true, data: await listSavedScenarios(ctx.user.id) })),
    create: protectedProcedure.input(simulationInput).mutation(async ({ ctx, input }) => {
      const row = await createSavedScenario({ userId: ctx.user.id, title: input.title, category: input.category, scenario: input.scenario, inputs: input.inputs });
      return { success: true, data: row } as const;
    }),
    delete: protectedProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
      await deleteSavedScenario(ctx.user.id, input.id);
      return { success: true, data: { deleted: true } } as const;
    }),
  }),
});

export type AppRouter = typeof appRouter;
