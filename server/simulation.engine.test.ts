import { describe, expect, it } from "vitest";
import { simulateScenario } from "../shared/simulation";

describe("deterministic simulation engine", () => {
  it("calculates recurring finance growth reproducibly", () => {
    const input = { title: "Five-year plan", category: "finance" as const, scenario: "What if I invest ₹10,000?", inputs: { initialAmount: 10000, monthlyContribution: 2000, annualReturn: 8, inflation: 4, durationYears: 5 } };
    const first = simulateScenario(input);
    const second = simulateScenario(input);
    expect(first.expected.headlineValue).toBe(161852);
    expect(first.expected.headlineValue).toBe(second.expected.headlineValue);
    expect(first.expected.timeline).toEqual(second.expected.timeline);
    expect(first.expected.metrics.investedAmount).toBe(130000);
    expect(first.expected.metrics.profit).toBe(31852);
  });

  it("uses controlled best and worst return assumptions", () => {
    const result = simulateScenario({ title: "Range", category: "finance", scenario: "What if I invest?", inputs: { initialAmount: 10000, monthlyContribution: 1000, annualReturn: 8, inflation: 4, durationYears: 5 } });
    expect(result.best.headlineValue).toBeGreaterThan(result.expected.headlineValue);
    expect(result.expected.headlineValue).toBeGreaterThan(result.worst.headlineValue);
    expect(result.assumptions.some((item) => item.includes("Controlled return range"))).toBe(true);
  });

  it("calculates category-specific education metrics without randomness", () => {
    const result = simulateScenario({ title: "Study rhythm", category: "education", scenario: "What if I study 2 extra hours every day?", inputs: { hoursPerDay: 2, daysPerWeek: 5, durationYears: 1 } });
    expect(result.expected.metrics.totalStudyHours).toBe(520);
    expect(result.expected.metrics.consistencyScore).toBe(85);
    expect(result.best.headlineValue).toBeGreaterThan(result.expected.headlineValue);
    expect(result.recommendations[0]).toContain("hours per week");
  });

  it("returns exact risk labels and confidence explanation", () => {
    const low = simulateScenario({ title: "Habit", category: "health", scenario: "What if I exercise?", inputs: { activitiesPerWeek: 3, activityMinutes: 30, consistency: 90, durationYears: 1 } });
    expect(["LOW", "MODERATE", "HIGH"]).toContain(low.riskLevel);
    expect(low.confidenceLabel).toMatch(/High|Medium|Low/);
    expect(low.confidenceExplanation).toContain("not a guarantee");
  });

  it("names the saving-versus-spending trade-off and finance sensitivities", () => {
    const result = simulateScenario({ title: "Save ₹100 each day", category: "finance", scenario: "What if I save ₹100 every day?", inputs: { initialAmount: 0, monthlyContribution: 3000, annualReturn: 8, durationYears: 5 } });
    expect(result.opportunityCost.optionB).toBe("Save it consistently");
    expect(result.recommendations.join(" ")).toContain("Contribution sensitivity");
    expect(result.recommendations.join(" ")).toContain("Return sensitivity");
    expect(result.recommendations.join(" ")).toContain("Lower-risk alternative");
  });

  it("names the skill-development versus passive-time trade-off", () => {
    const result = simulateScenario({ title: "Build a skill", category: "career", scenario: "What if I spend time developing a skill?", inputs: { weeklyHours: 5, startingSkill: 30, durationYears: 2 } });
    expect(result.opportunityCost.optionA).toBe("Leave the time passive");
    expect(result.opportunityCost.optionB).toBe("Develop the skill");
    expect(result.recommendations.join(" ")).toContain("Weekly time commitment");
  });
});
