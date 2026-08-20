import { ArrowLeft, ArrowRight, BriefcaseBusiness, Dumbbell, GraduationCap, HeartPulse, Lightbulb, PiggyBank, Sparkles, WalletCards } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useLocation, useSearch } from "wouter";

const categories = [
  { id: "finance", label: "Finance", description: "Money, saving & investing", icon: WalletCards, tint: "bg-[#f6d8c8]" },
  { id: "education", label: "Education", description: "Study, skills & growth", icon: GraduationCap, tint: "bg-[#d8d2eb]" },
  { id: "career", label: "Career", description: "Work & professional moves", icon: BriefcaseBusiness, tint: "bg-[#c9ded8]" },
  { id: "health", label: "Health & Lifestyle", description: "Habits, energy & wellbeing", icon: HeartPulse, tint: "bg-[#f1dfb6]" },
  { id: "productivity", label: "Productivity", description: "Time, routines & focus", icon: Sparkles, tint: "bg-[#e5d4bd]" },
  { id: "personal", label: "Personal Decisions", description: "The choices in between", icon: Lightbulb, tint: "bg-[#dae1ed]" },
  { id: "custom", label: "Custom", description: "Start with your own question", icon: PiggyBank, tint: "bg-[#ead7df]" },
];

const templateCopy: Record<string, { title: string; scenario: string; category: string }> = {
  invest: { title: "Invest ₹10,000", scenario: "What if I invest ₹10,000?", category: "finance" },
  save: { title: "Save ₹100 each day", scenario: "What if I save ₹100 every day?", category: "finance" },
  study: { title: "Study 2 hours more", scenario: "What if I study 2 extra hours every day?", category: "education" },
  exercise: { title: "Exercise 30 minutes", scenario: "What if I exercise 30 minutes every day?", category: "health" },
  "spend-save": { title: "Spend vs save", scenario: "What if I spend ₹5,000 instead of saving it?", category: "finance" },
};

export default function Simulate() {
  const [, navigate] = useLocation();
  const search = useSearch();
  const template = new URLSearchParams(search).get("template") ?? "";
  const preset = templateCopy[template];
  const [category, setCategory] = useState(preset?.category ?? "finance");
  const [title, setTitle] = useState(preset?.title ?? "");
  const [scenario, setScenario] = useState(preset?.scenario ?? "");
  const [duration, setDuration] = useState("5");
  const [initialAmount, setInitialAmount] = useState(template === "save" ? "0" : "10000");
  const [monthlyContribution, setMonthlyContribution] = useState(template === "save" ? "3000" : "2000");
  const [returnRate, setReturnRate] = useState("8");
  const [studyHours, setStudyHours] = useState(template === "study" ? "2" : "2");
  const [daysPerWeek, setDaysPerWeek] = useState("5");
  const [frequency, setFrequency] = useState<"daily" | "weekly" | "monthly" | "yearly">("monthly");
  const [activityMinutes, setActivityMinutes] = useState("30");
  const [activitiesPerWeek, setActivitiesPerWeek] = useState("4");
  const [weeklyHours, setWeeklyHours] = useState("4");
  const [additionalHours, setAdditionalHours] = useState("1");
  const [consistency, setConsistency] = useState("70");
  const [startingSkill, setStartingSkill] = useState("35");
  const [error, setError] = useState("");

  const selectedCategory = useMemo(() => categories.find((item) => item.id === category) ?? categories[0], [category]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const numericFields = [duration, initialAmount, monthlyContribution, returnRate, studyHours, daysPerWeek, activityMinutes, activitiesPerWeek, weeklyHours, additionalHours, consistency, startingSkill];
    if (title.trim().length < 2) { setError("Give this scenario a short name so you can find it again later."); return; }
    if (scenario.trim().length < 4) { setError("Describe what you are wondering in at least four characters."); return; }
    if (numericFields.some((value) => !Number.isFinite(Number(value)) || Number(value) < 0)) { setError("Use zero or a positive number for each assumption."); return; }
    if (Number(duration) < 1 || Number(duration) > 50) { setError("Choose a time horizon between 1 and 50 years."); return; }
    if (Number(returnRate) < -20 || Number(returnRate) > 100) { setError("Expected return must be between -20% and 100%."); return; }
    setError("");
    const payload = { category, title: title || selectedCategory.label, scenario: scenario || `What if I explore a ${selectedCategory.label.toLowerCase()} decision?`, inputs: { durationYears: Number(duration), frequency, initialAmount: Number(initialAmount), monthlyContribution: Number(monthlyContribution), annualReturn: Number(returnRate), hoursPerDay: Number(studyHours), daysPerWeek: Number(daysPerWeek), activityMinutes: Number(activityMinutes), activitiesPerWeek: Number(activitiesPerWeek), weeklyHours: Number(weeklyHours), additionalHours: Number(additionalHours), consistency: Number(consistency), startingSkill: Number(startingSkill) } };
    sessionStorage.setItem("what-if-draft", JSON.stringify(payload));
    navigate("/simulation/preview");
  };

  return <div className="min-h-screen bg-[#f7f4ed] text-[#3b3024]">
    <header className="border-b border-[#3b3024]/10 bg-[#f7f4ed]/90 backdrop-blur-xl"><div className="container flex h-[76px] items-center justify-between"><Link href="/" className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3b3024] text-lg font-bold text-[#f7f4ed]">?</span><span className="text-[15px] font-bold tracking-[-.03em]">What If<span className="text-[#d66b45]">.</span></span></Link><Link href="/" className="flex items-center gap-2 text-sm font-bold text-[#6f6255] hover:text-[#3b3024]"><ArrowLeft className="h-4 w-4" /> Back home</Link></div></header>
    <main className="container max-w-[1100px] py-12 lg:py-16"><div className="mb-10 max-w-2xl"><p className="eyebrow text-[#d66b45]">The question comes first</p><h1 className="display-serif mt-4 text-5xl leading-[.98] tracking-[-.05em] sm:text-6xl">Shape the scenario<br /><em className="text-[#d66b45]">you’re wondering about.</em></h1><p className="mt-6 max-w-xl text-base leading-7 text-[#6f6255]">Choose a lens, add a few assumptions, and we’ll show you the range of outcomes your decision could create.</p></div>
      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[.75fr_1.25fr]">
        <section className="rounded-[1.7rem] border border-[#3b3024]/10 bg-[#3b3024] p-6 text-white sm:p-7"><div className="flex items-start justify-between"><div><p className="eyebrow text-[#e8c77d]">Step 01</p><h2 className="mt-3 text-2xl font-bold tracking-[-.035em]">Choose your lens</h2></div><span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">{categories.length} paths</span></div><div className="mt-7 space-y-2">{categories.map((item) => { const Icon = item.icon; const active = item.id === category; return <button type="button" key={item.id} onClick={() => setCategory(item.id)} className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-all ${active ? "bg-[#f7f4ed] text-[#3b3024]" : "text-white/70 hover:bg-white/10 hover:text-white"}`}><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${active ? item.tint : "bg-white/10"}`}><Icon className="h-4 w-4" /></span><span className="min-w-0"><span className="block text-sm font-bold">{item.label}</span><span className={`mt-0.5 block truncate text-[11px] ${active ? "text-[#6f6255]" : "text-white/45"}`}>{item.description}</span></span>{active && <span className="ml-auto h-2 w-2 rounded-full bg-[#d66b45]" />}</button> })}</div><div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-5 text-white/55"><span className="font-bold text-[#e8c77d]">A note on estimates.</span> Your result will be a transparent projection, not a promise about the future.</div></section>
        <section className="rounded-[1.7rem] border border-[#3b3024]/10 bg-[#fffdf7] p-6 shadow-[0_16px_50px_rgba(57,39,20,.07)] sm:p-8"><div className="flex items-center justify-between"><div><p className="eyebrow text-[#d66b45]">Step 02</p><h2 className="mt-3 text-2xl font-bold tracking-[-.035em]">Add the details</h2></div><span className="text-sm font-bold text-[#a19485]">{selectedCategory.label}</span></div><div className="mt-8 space-y-6"><div><label htmlFor="scenario-title" className="mb-2 block text-xs font-bold uppercase tracking-[.12em] text-[#6f6255]">Give it a name</label><input id="scenario-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. My five-year investment plan" className="h-12 w-full rounded-xl border border-[#3b3024]/14 bg-[#f7f4ed] px-4 text-sm outline-none transition focus:border-[#d66b45] focus:ring-2 focus:ring-[#d66b45]/10" /></div><div><label htmlFor="scenario" className="mb-2 block text-xs font-bold uppercase tracking-[.12em] text-[#6f6255]">What are you wondering?</label><textarea id="scenario" value={scenario} onChange={(event) => setScenario(event.target.value)} placeholder="Write the decision in your own words..." rows={3} className="w-full resize-none rounded-xl border border-[#3b3024]/14 bg-[#f7f4ed] px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#d66b45] focus:ring-2 focus:ring-[#d66b45]/10" /></div><div className="grid gap-4 sm:grid-cols-2"><div><label htmlFor="duration" className="mb-2 block text-xs font-bold uppercase tracking-[.12em] text-[#6f6255]">Time horizon</label><div className="relative"><input id="duration" type="number" min="1" max="50" value={duration} onChange={(event) => setDuration(event.target.value)} className="h-12 w-full rounded-xl border border-[#3b3024]/14 bg-[#f7f4ed] px-4 pr-16 text-sm outline-none focus:border-[#d66b45]" /><span className="pointer-events-none absolute right-4 top-3.5 text-xs font-semibold text-[#a19485]">years</span></div></div><div><label htmlFor="frequency" className="mb-2 block text-xs font-bold uppercase tracking-[.12em] text-[#6f6255]">Frequency</label><select id="frequency" value={frequency} onChange={(event) => setFrequency(event.target.value as typeof frequency)} className="h-12 w-full appearance-none rounded-xl border border-[#3b3024]/14 bg-[#f7f4ed] px-4 text-sm outline-none focus:border-[#d66b45]"><option value="monthly">Monthly</option><option value="weekly">Weekly</option><option value="daily">Daily</option><option value="yearly">Yearly</option></select></div></div>{category === "finance" && <div className="rounded-2xl bg-[#f5eee5] p-5"><div className="mb-4 flex items-center gap-2"><WalletCards className="h-4 w-4 text-[#d66b45]" /><p className="text-sm font-bold">Money assumptions</p></div><div className="grid gap-4 sm:grid-cols-3"><Field label="Initial input" value={initialAmount} onChange={setInitialAmount} prefix="₹" /><Field label="Monthly addition" value={monthlyContribution} onChange={setMonthlyContribution} prefix="₹" /><Field label="Expected return" value={returnRate} onChange={setReturnRate} suffix="%" /></div><p className="mt-4 text-[11px] leading-5 text-[#8a7c6d]">We’ll also model inflation and a controlled range around your expected return.</p></div>}{category === "education" && <div className="rounded-2xl bg-[#f5eee5] p-5"><div className="mb-4 flex items-center gap-2"><GraduationCap className="h-4 w-4 text-[#d66b45]" /><p className="text-sm font-bold">Study rhythm</p></div><div className="grid gap-4 sm:grid-cols-2"><Field label="Extra hours / day" value={studyHours} onChange={setStudyHours} suffix="hrs" /><Field label="Days / week" value={daysPerWeek} onChange={setDaysPerWeek} suffix="days" /></div></div>}{category === "health" && <div className="rounded-2xl bg-[#f5eee5] p-5"><div className="mb-4 flex items-center gap-2"><HeartPulse className="h-4 w-4 text-[#d66b45]" /><p className="text-sm font-bold">Habit rhythm</p></div><div className="grid gap-4 sm:grid-cols-3"><Field label="Minutes / session" value={activityMinutes} onChange={setActivityMinutes} suffix="min" /><Field label="Sessions / week" value={activitiesPerWeek} onChange={setActivitiesPerWeek} suffix="times" /><Field label="Consistency" value={consistency} onChange={setConsistency} suffix="%" /></div></div>}{category === "productivity" && <div className="rounded-2xl bg-[#f5eee5] p-5"><div className="mb-4 flex items-center gap-2"><Sparkles className="h-4 w-4 text-[#d66b45]" /><p className="text-sm font-bold">Focus rhythm</p></div><Field label="Additional hours / day" value={additionalHours} onChange={setAdditionalHours} suffix="hrs" /></div>}{category === "career" && <div className="rounded-2xl bg-[#f5eee5] p-5"><div className="mb-4 flex items-center gap-2"><BriefcaseBusiness className="h-4 w-4 text-[#d66b45]" /><p className="text-sm font-bold">Skill development</p></div><div className="grid gap-4 sm:grid-cols-2"><Field label="Learning hours / week" value={weeklyHours} onChange={setWeeklyHours} suffix="hrs" /><Field label="Starting skill" value={startingSkill} onChange={setStartingSkill} suffix="/100" /></div></div>}{category !== "finance" && category !== "education" && category !== "health" && category !== "productivity" && category !== "career" && <div className="rounded-2xl bg-[#f5eee5] p-5"><div className="flex items-start gap-3"><Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#d66b45]" /><div><p className="text-sm font-bold">A thoughtful baseline</p><p className="mt-1 text-xs leading-5 text-[#8a7c6d]">We’ll use transparent, category-specific assumptions and show them alongside your result so you can adjust them later.</p></div></div></div>}</div>{error && <p role="alert" className="mt-5 rounded-xl border border-[#d66b45]/20 bg-[#fff3ed] px-4 py-3 text-xs font-semibold leading-5 text-[#a45038]">{error}</p>}<button type="submit" className="group mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#d66b45] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_24px_rgba(214,107,69,.2)] transition-all hover:-translate-y-0.5 hover:bg-[#c35c38]">See what could happen <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button></section>
      </form>
    </main>
  </div>;
}

function Field({ label, value, onChange, prefix, suffix }: { label: string; value: string; onChange: (value: string) => void; prefix?: string; suffix?: string }) {
  return <div><label className="mb-2 block text-[10px] font-bold uppercase tracking-[.08em] text-[#8a7c6d]">{label}</label><div className="relative"><input type="number" min="0" step="any" value={value} onChange={(event) => onChange(event.target.value)} className="h-11 w-full rounded-xl border border-[#3b3024]/12 bg-[#fffdf7] px-3 text-sm font-bold outline-none focus:border-[#d66b45]" />{(prefix || suffix) && <span className="pointer-events-none absolute right-3 top-3 text-[11px] font-bold text-[#a19485]">{prefix || suffix}</span>}</div></div>;
}
