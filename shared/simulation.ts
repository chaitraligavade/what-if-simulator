export const SIMULATION_CATEGORIES = ["finance", "education", "career", "health", "productivity", "personal", "custom"] as const;
export type SimulationCategory = (typeof SIMULATION_CATEGORIES)[number];
export type RiskLevel = "LOW" | "MODERATE" | "HIGH";
export type OutcomeLabel = "Best Case" | "Expected Case" | "Worst Case";

export type SimulationInputs = {
  initialAmount?: number;
  monthlyContribution?: number;
  annualReturn?: number;
  inflation?: number;
  volatility?: number;
  hoursPerDay?: number;
  daysPerWeek?: number;
  additionalHours?: number;
  activityMinutes?: number;
  activitiesPerWeek?: number;
  consistency?: number;
  weeklyHours?: number;
  startingSkill?: number;
  externalDependence?: number;
  durationYears: number;
  frequency?: "daily" | "weekly" | "monthly" | "yearly";
};

export type TimelinePoint = { period: string; value: number; invested?: number; label?: string };
export type SimulationOutcome = {
  label: OutcomeLabel;
  headlineValue: number;
  totalInput: number;
  impact: number;
  inflationAdjusted?: number;
  timeline: TimelinePoint[];
  metrics: Record<string, number>;
};

export type SimulationResult = {
  title: string;
  category: SimulationCategory;
  scenario: string;
  inputs: SimulationInputs;
  assumptions: string[];
  expected: SimulationOutcome;
  best: SimulationOutcome;
  worst: SimulationOutcome;
  riskScore: number;
  riskLevel: RiskLevel;
  riskFactors: string[];
  confidenceScore: number;
  confidenceLabel: "High" | "Medium" | "Low";
  confidenceExplanation: string;
  recommendations: string[];
  positiveOutcomes: string[];
  negativeOutcomes: string[];
  opportunityCost: { optionA: string; optionB: string; difference: number; explanation: string };
  disclaimer: string;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const safe = (value: number | undefined, fallback: number) => Number.isFinite(value) ? Math.max(0, value as number) : fallback;
const round = (value: number, decimals = 0) => Number(value.toFixed(decimals));
const years = (duration: number) => clamp(Math.round(safe(duration, 5)), 1, 50);

function financeOutcome(label: OutcomeLabel, initial: number, monthly: number, annualReturn: number, inflation: number, duration: number): SimulationOutcome {
  const months = duration * 12;
  const rate = annualReturn / 100 / 12;
  const growthFactor = Math.pow(1 + rate, months);
  const recurring = Math.abs(rate) < 0.000001 ? monthly * months : monthly * ((growthFactor - 1) / rate);
  const finalValue = initial * growthFactor + recurring;
  const totalInput = initial + monthly * months;
  const inflationAdjusted = finalValue / Math.pow(1 + inflation / 100, duration);
  const timeline: TimelinePoint[] = [];
  for (let year = 0; year <= duration; year += 1) {
    const elapsed = year * 12;
    const factor = Math.pow(1 + rate, elapsed);
    const recurringAtPoint = Math.abs(rate) < 0.000001 ? monthly * elapsed : monthly * ((factor - 1) / rate);
    timeline.push({ period: year === 0 ? "Today" : `Year ${year}`, value: round(initial * factor + recurringAtPoint), invested: round(initial + monthly * elapsed) });
  }
  return { label, headlineValue: round(finalValue), totalInput: round(totalInput), impact: round(finalValue - totalInput), inflationAdjusted: round(inflationAdjusted), timeline, metrics: { investedAmount: round(totalInput), projectedValue: round(finalValue), profit: round(finalValue - totalInput), inflationAdjustedValue: round(inflationAdjusted), annualReturn: round(annualReturn, 2) } };
}

function habitOutcome(label: OutcomeLabel, category: SimulationCategory, inputs: SimulationInputs, multiplier: number): SimulationOutcome {
  const duration = years(inputs.durationYears);
  const weeks = duration * 52;
  let headlineValue = 0;
  let totalInput = 0;
  let impact = 0;
  const timeline: TimelinePoint[] = [];
  const metrics: Record<string, number> = {};
  if (category === "education") {
    const hours = safe(inputs.hoursPerDay, 2) * safe(inputs.daysPerWeek, 5) * weeks * multiplier;
    headlineValue = hours;
    totalInput = safe(inputs.hoursPerDay, 2) * safe(inputs.daysPerWeek, 5) * weeks;
    impact = Math.max(0, hours - totalInput);
    metrics.totalStudyHours = round(hours);
    metrics.consistencyScore = round(clamp(45 + safe(inputs.daysPerWeek, 5) * 8 * multiplier, 0, 100));
    metrics.projectedImprovement = round(clamp(hours / Math.max(1, weeks * 1.5), 0, 100));
    for (let year = 1; year <= duration; year += 1) timeline.push({ period: `Year ${year}`, value: round(hours * year / duration) });
  } else if (category === "productivity") {
    const hours = safe(inputs.additionalHours, 1) * 365 * duration * multiplier;
    headlineValue = hours;
    totalInput = safe(inputs.additionalHours, 1) * 365 * duration;
    impact = Math.max(0, hours - totalInput);
    metrics.additionalProductiveHours = round(hours);
    metrics.accumulatedTime = round(hours / 24, 1);
    metrics.productivityScore = round(clamp(40 + safe(inputs.additionalHours, 1) * 18 * multiplier, 0, 100));
    for (let year = 1; year <= duration; year += 1) timeline.push({ period: `Year ${year}`, value: round(hours * year / duration) });
  } else if (category === "health") {
    const sessions = safe(inputs.activitiesPerWeek, 4) * weeks * multiplier;
    const minutes = sessions * safe(inputs.activityMinutes, 30);
    headlineValue = minutes;
    totalInput = safe(inputs.activitiesPerWeek, 4) * weeks * safe(inputs.activityMinutes, 30);
    impact = Math.max(0, minutes - totalInput);
    metrics.activityMinutes = round(minutes);
    metrics.habitConsistency = round(clamp(45 + safe(inputs.consistency, 70) * 0.45 * multiplier, 0, 100));
    metrics.progressIndicator = round(clamp(30 + minutes / Math.max(1, weeks * 12), 0, 100));
    for (let year = 1; year <= duration; year += 1) timeline.push({ period: `Year ${year}`, value: round(minutes * year / duration) });
  } else if (category === "career") {
    const learningHours = safe(inputs.weeklyHours, 4) * weeks * multiplier;
    const startingSkill = safe(inputs.startingSkill, 35);
    headlineValue = clamp(startingSkill + learningHours / 30, 0, 100);
    totalInput = startingSkill;
    impact = headlineValue - startingSkill;
    metrics.accumulatedLearningHours = round(learningHours);
    metrics.skillGrowthIndicator = round(impact, 1);
    metrics.consistencyScore = round(clamp(40 + safe(inputs.weeklyHours, 4) * 7 * multiplier, 0, 100));
    for (let year = 1; year <= duration; year += 1) timeline.push({ period: `Year ${year}`, value: round(clamp(startingSkill + learningHours * year / duration / 30, 0, 100), 1) });
  } else {
    const effort = (safe(inputs.weeklyHours, 3) || safe(inputs.hoursPerDay, 1)) * weeks * multiplier;
    headlineValue = effort;
    totalInput = (safe(inputs.weeklyHours, 3) || safe(inputs.hoursPerDay, 1)) * weeks;
    impact = Math.max(0, effort - totalInput);
    metrics.timeInvested = round(effort);
    metrics.progressIndicator = round(clamp(35 + effort / Math.max(1, weeks * 1.5), 0, 100));
    for (let year = 1; year <= duration; year += 1) timeline.push({ period: `Year ${year}`, value: round(effort * year / duration) });
  }
  return { label, headlineValue: round(headlineValue, 1), totalInput: round(totalInput, 1), impact: round(impact, 1), timeline, metrics };
}

export function simulateScenario({ title, category, scenario, inputs }: { title: string; category: SimulationCategory; scenario: string; inputs: SimulationInputs }): SimulationResult {
  const duration = years(inputs.durationYears);
  const normalized: SimulationInputs = { ...inputs, durationYears: duration };
  let expected: SimulationOutcome;
  let best: SimulationOutcome;
  let worst: SimulationOutcome;
  const assumptions: string[] = [];
  if (category === "finance") {
    const initial = safe(inputs.initialAmount, 10000);
    const monthly = safe(inputs.monthlyContribution, 2000);
    const annualReturn = safe(inputs.annualReturn, 8);
    const inflation = safe(inputs.inflation, 4);
    const volatility = safe(inputs.volatility, 3);
    expected = financeOutcome("Expected Case", initial, monthly, annualReturn, inflation, duration);
    best = financeOutcome("Best Case", initial, monthly, annualReturn + 3, inflation, duration);
    worst = financeOutcome("Worst Case", initial, monthly, Math.max(-5, annualReturn - 3), inflation, duration);
    assumptions.push(`Expected annual return: ${round(annualReturn, 1)}%`, `Inflation assumption: ${round(inflation, 1)}%`, `Controlled return range: ${round(Math.max(-5, annualReturn - 3), 1)}% to ${round(annualReturn + 3, 1)}%`, `Volatility assumption: ${round(volatility, 1)}%`);
  } else {
    expected = habitOutcome("Expected Case", category, normalized, 1);
    best = habitOutcome("Best Case", category, normalized, 1.18);
    worst = habitOutcome("Worst Case", category, normalized, 0.78);
    assumptions.push("Expected consistency is based on the inputs you provided.", "Best and worst cases apply controlled consistency adjustments, not random outcomes.", `Simulation horizon: ${duration} year${duration === 1 ? "" : "s"}`);
  }

  const baseRisk = category === "finance" ? safe(inputs.annualReturn, 8) * 2.2 + safe(inputs.volatility, 3) * 4 - duration * 0.6 : (100 - safe(inputs.consistency, 70)) * 0.35 + safe(inputs.externalDependence, 30) * 0.35 + (category === "career" ? 18 : 10);
  const riskScore = round(clamp(baseRisk, 8, 92));
  const riskLevel: RiskLevel = riskScore < 35 ? "LOW" : riskScore < 65 ? "MODERATE" : "HIGH";
  const riskFactors = category === "finance" ? ["The result changes materially with the return assumption.", "Market volatility can widen the outcome range.", duration >= 10 ? "A longer horizon adds compounding but also more exposure to uncertainty." : "A shorter horizon gives compounding less time to work."] : ["Consistency is the biggest driver of the result.", "Your available time can change across the horizon.", category === "career" ? "External opportunities can influence the real-world outcome." : "The projection assumes the chosen routine remains broadly sustainable."];
  const inputCount = Object.values(inputs).filter((value) => value !== undefined && value !== null).length;
  const confidenceScore = round(clamp(52 + inputCount * 4 - (category === "custom" ? 14 : 0) - riskScore * 0.14, 28, 91));
  const confidenceLabel: "High" | "Medium" | "Low" = confidenceScore >= 75 ? "High" : confidenceScore >= 55 ? "Medium" : "Low";
  const confidenceExplanation = "Confidence represents how strongly the result depends on the assumptions and inputs available. It is not a guarantee of the actual future outcome.";
  const recommendations: string[] = [];
  if (category === "finance") {
    recommendations.push(`Contribution sensitivity: increasing your monthly contribution by ₹1,000 would raise the projected final value over this horizon.`);
    recommendations.push("Return sensitivity: compare the expected return with a lower-return alternative before relying on it.");
    recommendations.push("Lower-risk alternative: test a shorter horizon, smaller contribution, or more conservative return assumption.");
    if (riskLevel === "HIGH") recommendations.push("The current assumption set is HIGH risk; consider a lower-risk path before committing.");
  } else if (category === "education") {
    recommendations.push(`Weekly time commitment: your study plan requires approximately ${round(safe(inputs.hoursPerDay, 2) * safe(inputs.daysPerWeek, 5))} hours per week.`);
    recommendations.push("Protecting a consistent weekly rhythm will matter more than occasional bursts of effort.");
    recommendations.push("Sensitivity: compare a smaller daily commitment to see whether the habit remains sustainable.");
  } else if (category === "health") {
    recommendations.push("Weekly time commitment: start with a frequency you can repeat on an ordinary week, then increase ambition gradually.");
    recommendations.push("Track consistency first; the progress indicator improves as the habit becomes reliable.");
    recommendations.push("Lower-risk alternative: test a shorter session or one fewer weekly session before increasing intensity.");
  } else if (category === "career") {
    recommendations.push(`Weekly time commitment: protect approximately ${round(safe(inputs.weeklyHours, 4))} hours each week for skill development.`);
    recommendations.push("Pair the time investment with a tangible project so the accumulated learning becomes visible evidence.");
    recommendations.push("Sensitivity: compare a smaller weekly commitment and review the result each quarter as external opportunities change.");
  } else {
    recommendations.push("Try a second scenario with a lower commitment to see whether the trade-off still feels worthwhile.");
    recommendations.push("Use the comparison view to decide which assumption you are most comfortable carrying.");
  }

  const positiveOutcomes = category === "finance" ? [`Compounding gives recurring contributions more time to grow.`, `The expected case ends above the total amount contributed under the selected return assumption.`] : category === "education" ? [`The plan creates approximately ${round(expected.headlineValue)} hours of deliberate study over the horizon.`, `A consistent weekly rhythm can make progress easier to sustain.`] : category === "health" ? [`Repeating the habit creates ${round(expected.headlineValue)} minutes of activity over the horizon.`, `Consistency is rewarded more than occasional intensity in this model.`] : [`The decision creates ${round(expected.headlineValue)} units of accumulated effort or progress.`, `A repeatable commitment makes the projected benefit more visible over time.`];
  const negativeOutcomes = category === "finance" ? [`The result can fall if returns are lower than the expected assumption.`, `The money remains exposed to the uncertainty represented by the outcome range.`] : category === "education" ? [`The plan uses time that could have gone to rest, work, or entertainment.`, `Missing enough weeks can reduce the consistency score quickly.`] : category === "health" ? [`The plan needs enough recovery and flexibility to remain sustainable.`, `A busy period can interrupt the consistency assumed by the projection.`] : [`The time commitment is not available for other priorities.`, `External factors can make the actual result differ from the modeled path.`];
  const scenarioText = `${title} ${scenario}`.toLowerCase();
  const opportunityCost = category === "finance" && /save|saving/.test(scenarioText) ? { optionA: "Spend the available money now", optionB: "Save it consistently", difference: expected.headlineValue, explanation: `Saving trades an immediate purchase for an estimated future value of ₹${expected.headlineValue.toLocaleString("en-IN")}. The benefit depends on keeping the contribution habit.` } : category === "finance" ? { optionA: `Spend ₹${round(safe(inputs.initialAmount, 10000)).toLocaleString("en-IN")} today`, optionB: `Invest ₹${round(safe(inputs.initialAmount, 10000)).toLocaleString("en-IN")}`, difference: expected.headlineValue - safe(inputs.initialAmount, 10000), explanation: `Choosing to spend the initial amount gives you an immediate benefit. Investing it creates an estimated future value of ₹${expected.headlineValue.toLocaleString("en-IN")} under the expected assumptions.` } : category === "education" ? { optionA: "Use the time for entertainment", optionB: "Study for the chosen hours", difference: expected.headlineValue, explanation: `The opportunity cost of the study plan is the leisure time you give up; in exchange, the projection shows approximately ${round(expected.headlineValue)} hours of deliberate practice.` } : category === "career" ? { optionA: "Leave the time passive", optionB: "Develop the skill", difference: expected.headlineValue - safe(inputs.startingSkill, 35), explanation: `Skill development trades passive time for approximately ${round(expected.headlineValue - safe(inputs.startingSkill, 35), 1)} points of projected skill growth under the selected weekly commitment.` } : { optionA: "Keep the time uncommitted", optionB: "Commit to the chosen routine", difference: expected.headlineValue, explanation: `The trade-off is the time you reserve for this decision. The projected benefit is easier to see when compared with leaving those hours unplanned.` };
  return { title, category, scenario, inputs: normalized, assumptions, expected, best, worst, riskScore, riskLevel, riskFactors, confidenceScore, confidenceLabel, confidenceExplanation, recommendations, positiveOutcomes, negativeOutcomes, opportunityCost, disclaimer: "Simulations are estimates and should not be considered financial, medical, academic, or professional advice." };
}
