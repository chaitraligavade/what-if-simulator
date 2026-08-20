import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Bookmark, Compass, LogIn, Menu, Play, ShieldCheck, Sparkles, TrendingUp, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";

const examples = [
  { eyebrow: "Finance", title: "Invest ₹10,000", copy: "See how a single decision could compound over five years.", accent: "bg-[#f6d8c8]", icon: TrendingUp, template: "invest" },
  { eyebrow: "Money habit", title: "Save ₹100 each day", copy: "Turn a small daily habit into a meaningful future balance.", accent: "bg-[#e8e1b4]", icon: Bookmark, template: "save" },
  { eyebrow: "Learning", title: "Study 2 hours more", copy: "Understand the time investment behind consistent progress.", accent: "bg-[#c9ded8]", icon: Sparkles, template: "study" },
  { eyebrow: "Wellbeing", title: "Exercise 30 minutes", copy: "Explore the quiet effect of showing up for yourself.", accent: "bg-[#d8d2eb]", icon: Compass, template: "exercise" },
  { eyebrow: "Trade-off", title: "Spend vs save", copy: "Compare the immediate joy of spending with the future value of saving.", accent: "bg-[#dae1ed]", icon: BarChart3, template: "spend-save" },
];

const features = [
  { number: "01", title: "Make a choice", copy: "Start with the decision on your mind, from money to routines to career moves." },
  { number: "02", title: "See the shape of it", copy: "Watch deterministic projections turn your inputs into a range of possible paths." },
  { number: "03", title: "Move with clarity", copy: "Compare trade-offs, understand risk, and take the next step with context." },
];

export default function Home() {
  const [, navigate] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();

  const begin = () => navigate(user ? "/dashboard" : "/simulate");

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f4ed] text-[#3b3024]">
      <header className="relative z-20 border-b border-[#3b3024]/10 bg-[#f7f4ed]/90 backdrop-blur-xl">
        <div className="container flex h-[76px] items-center justify-between">
          <Link href="/" className="group flex items-center gap-3" aria-label="What If home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3b3024] text-[#f7f4ed] transition-transform group-hover:rotate-12">
              <span className="text-lg font-bold">?</span>
            </span>
            <span className="text-[15px] font-bold tracking-[-0.03em]">What If<span className="text-[#d66b45]">.</span></span>
          </Link>
          <nav className="hidden items-center gap-8 text-[13px] font-semibold text-[#6f6255] md:flex">
            <a href="#how-it-works" className="transition-colors hover:text-[#3b3024]">How it works</a>
            <a href="#examples" className="transition-colors hover:text-[#3b3024]">Examples</a>
            <a href="#about" className="transition-colors hover:text-[#3b3024]">About</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <button onClick={() => startLogin()} className="rounded-full px-4 py-2.5 text-[13px] font-bold text-[#6f6255] transition-colors hover:text-[#3b3024]">Log in</button>
            <button onClick={begin} className="group flex items-center gap-2 rounded-full bg-[#3b3024] px-5 py-2.5 text-[13px] font-bold text-[#fbf8f0] shadow-[0_7px_20px_rgba(59,48,36,.14)] transition-all hover:-translate-y-0.5 hover:bg-[#514335]">
              Start exploring <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
          <button className="rounded-full p-2 md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && <div className="container space-y-1 border-t border-[#3b3024]/10 pb-4 pt-3 md:hidden"><a href="#how-it-works" onClick={() => setMenuOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-semibold">How it works</a><a href="#examples" onClick={() => setMenuOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-semibold">Examples</a><button onClick={begin} className="mt-2 w-full rounded-full bg-[#3b3024] px-4 py-3 text-sm font-bold text-white">Start exploring</button></div>}
      </header>

      <main>
        <section className="paper-grid relative isolate border-b border-[#3b3024]/10">
          <div className="pointer-events-none absolute -left-32 top-24 -z-10 h-80 w-80 rounded-full bg-[#f2c7b4]/45 blur-3xl" />
          <div className="pointer-events-none absolute -right-28 top-10 -z-10 h-96 w-96 rounded-full bg-[#e8e1b4]/45 blur-3xl" />
          <div className="container grid min-h-[645px] items-center gap-16 py-20 lg:grid-cols-[1.02fr_.98fr] lg:gap-12 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: [0.23, 1, .32, 1] }}>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#3b3024]/15 bg-white/50 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[.18em] text-[#7b6d5f]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d66b45]" /> A kinder way to decide
              </div>
              <h1 className="display-serif max-w-[650px] text-[clamp(4rem,9vw,7.4rem)] leading-[.88] tracking-[-.055em] text-[#3b3024]">What if<br /><em className="text-[#d66b45]">you tried?</em></h1>
              <p className="mt-8 max-w-[490px] text-lg leading-8 text-[#6f6255]">Explore your choices before you make them. See how today’s small decisions can shape the life you’re building.</p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <button onClick={begin} className="group flex items-center gap-3 rounded-full bg-[#d66b45] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_24px_rgba(214,107,69,.25)] transition-all hover:-translate-y-0.5 hover:bg-[#c35c38]">Start a simulation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button>
                <a href="#examples" className="flex items-center gap-2 rounded-full border border-[#3b3024]/15 bg-white/50 px-5 py-3.5 text-sm font-bold text-[#514335] transition-colors hover:bg-white"><Play className="h-3.5 w-3.5 fill-current" /> See examples</a>
              </div>
              <div className="mt-12 flex items-center gap-3 text-xs font-semibold text-[#8a7c6d]"><span className="flex -space-x-2"><span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f7f4ed] bg-[#c9ded8] text-[10px]">A</span><span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f7f4ed] bg-[#e8e1b4] text-[10px]">M</span><span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f7f4ed] bg-[#d8d2eb] text-[10px]">S</span></span> Built for curious minds, not perfect plans</div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: .96, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .7, delay: .12, ease: [0.23, 1, .32, 1] }} className="relative mx-auto w-full max-w-[560px] lg:mr-0">
              <div className="absolute -left-8 top-8 hidden rounded-2xl border border-[#3b3024]/10 bg-[#fffdf7]/85 p-3 shadow-xl backdrop-blur-sm sm:block float-slow"><div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#8a7c6d]"><span className="h-2 w-2 rounded-full bg-[#76a18f]" /> momentum</div><div className="text-xl font-bold">+ 24%</div><div className="mt-1 text-[10px] text-[#8a7c6d]">over your horizon</div></div>
              <div className="relative rounded-[2.2rem] border border-[#3b3024]/12 bg-[#fffdf7] p-4 shadow-[0_30px_70px_rgba(57,39,20,.16)] sm:p-6">
                <div className="flex items-center justify-between border-b border-[#3b3024]/10 pb-5"><div><p className="eyebrow text-[#8a7c6d]">your next thought</p><p className="mt-1 text-lg font-bold tracking-[-.03em]">What if I invest ₹10,000?</p></div><div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f6d8c8] text-[#c35c38]"><TrendingUp className="h-5 w-5" /></div></div>
                <div className="mt-7 rounded-2xl bg-[#f5eee5] p-5"><div className="flex items-end justify-between"><div><p className="text-xs font-bold text-[#8a7c6d]">expected value</p><p className="mt-1 text-3xl font-bold tracking-[-.05em]">₹16,429</p></div><p className="rounded-full bg-[#dcebe4] px-2.5 py-1 text-[10px] font-bold text-[#56816d]">+64.3%</p></div><div className="relative mt-8 h-[150px] overflow-hidden"><svg viewBox="0 0 500 150" preserveAspectRatio="none" className="h-full w-full"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d66b45" stopOpacity=".24" /><stop offset="1" stopColor="#d66b45" stopOpacity="0" /></linearGradient></defs><path d="M0 133 C43 127 61 119 90 122 S138 98 164 108 S215 81 242 89 S285 72 318 74 S351 49 382 57 S427 34 500 10 L500 150 L0 150Z" fill="url(#area)" /><path d="M0 133 C43 127 61 119 90 122 S138 98 164 108 S215 81 242 89 S285 72 318 74 S351 49 382 57 S427 34 500 10" fill="none" stroke="#d66b45" strokeWidth="3" strokeLinecap="round" /></svg><div className="absolute inset-x-0 bottom-0 flex justify-between text-[10px] font-semibold text-[#a19485]"><span>Today</span><span>Year 2</span><span>Year 5</span></div></div></div>
                <div className="mt-5 grid grid-cols-3 gap-2"><div className="rounded-xl bg-[#f5eee5] p-3"><div className="mb-3 h-2 w-2 rounded-full bg-[#9a6b58]" /><p className="text-[10px] font-bold text-[#8a7c6d]">Worst</p><p className="mt-1 text-sm font-bold">₹14.1k</p></div><div className="rounded-xl border border-[#d66b45]/25 bg-[#fff8f2] p-3"><div className="mb-3 h-2 w-2 rounded-full bg-[#d66b45]" /><p className="text-[10px] font-bold text-[#8a7c6d]">Expected</p><p className="mt-1 text-sm font-bold">₹16.4k</p></div><div className="rounded-xl bg-[#f5eee5] p-3"><div className="mb-3 h-2 w-2 rounded-full bg-[#76a18f]" /><p className="text-[10px] font-bold text-[#8a7c6d]">Best</p><p className="mt-1 text-sm font-bold">₹19.2k</p></div></div>
              </div>
              <div className="absolute -bottom-7 -right-5 hidden rounded-2xl border border-[#3b3024]/10 bg-[#3b3024] px-4 py-3 text-white shadow-xl sm:block"><p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#cdbfb0]">confidence</p><p className="mt-1 text-sm font-bold">Medium · 72%</p></div>
            </motion.div>
          </div>
        </section>

        <section id="how-it-works" className="container py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-24"><div><p className="eyebrow text-[#d66b45]">A clearer way forward</p><h2 className="display-serif mt-4 max-w-md text-4xl leading-[1.02] tracking-[-.04em] sm:text-5xl">Your future is built from small, repeatable choices.</h2><p className="mt-6 max-w-sm leading-7 text-[#6f6255]">What If? helps you slow down just enough to see the paths your decisions open up — without pretending any path is guaranteed.</p></div><div className="divide-y divide-[#3b3024]/10">{features.map((feature, index) => <motion.div key={feature.number} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .45, delay: index * .08 }} className="grid gap-4 py-7 sm:grid-cols-[64px_1fr] sm:gap-6"><span className="text-sm font-bold text-[#d66b45]">{feature.number}</span><div><h3 className="text-xl font-bold tracking-[-.025em]">{feature.title}</h3><p className="mt-2 max-w-lg leading-7 text-[#6f6255]">{feature.copy}</p></div></motion.div>)}</div></div>
        </section>

        <section id="examples" className="border-y border-[#3b3024]/10 bg-[#ede7dc] py-24 lg:py-28"><div className="container"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="eyebrow text-[#d66b45]">Start somewhere</p><h2 className="display-serif mt-3 text-4xl tracking-[-.04em] sm:text-5xl">A question is enough.</h2></div><button onClick={begin} className="group flex items-center gap-2 text-sm font-bold text-[#d66b45]">Browse all scenarios <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button></div><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{examples.map((example, index) => { const Icon = example.icon; return <motion.button key={example.title} onClick={() => navigate(`/simulate?template=${example.template}`)} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .4, delay: index * .06 }} className={`group min-h-[250px] rounded-[1.4rem] ${example.accent} p-6 text-left transition-all hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(57,39,20,.1)]`}><div className="flex items-start justify-between"><span className="rounded-full bg-white/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#6f6255]">{example.eyebrow}</span><Icon className="h-5 w-5 text-[#6f6255] transition-transform group-hover:rotate-12" /></div><div className="mt-16"><h3 className="text-xl font-bold tracking-[-.035em]">{example.title}</h3><p className="mt-2 text-sm leading-6 text-[#6f6255]">{example.copy}</p></div></motion.button>; })}</div></div></section>

        <section id="about" className="container py-24 lg:py-32"><div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-24"><div className="relative overflow-hidden rounded-[2rem] bg-[#3b3024] p-8 text-[#fbf8f0] sm:p-12"><div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#fbf8f0]/10" /><div className="absolute -bottom-28 -left-14 h-64 w-64 rounded-full border border-[#fbf8f0]/10" /><ShieldCheck className="relative h-7 w-7 text-[#e8c77d]" /><h2 className="display-serif relative mt-12 max-w-md text-4xl leading-[1.05] tracking-[-.035em] sm:text-5xl">Estimates, not promises.</h2><p className="relative mt-6 max-w-md leading-7 text-[#cdbfb0]">Every projection is deterministic and transparent about its assumptions. The point is not to predict the future — it’s to make your choices easier to think about.</p><div className="relative mt-10 flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-[#e8c77d]"><BarChart3 className="h-4 w-4" /> Built on clarity</div></div><div><p className="eyebrow text-[#d66b45]">Made for the in-between</p><h2 className="display-serif mt-4 text-4xl leading-[1.03] tracking-[-.04em] sm:text-5xl">There is more than one good path.</h2><p className="mt-7 leading-8 text-[#6f6255]">Whether you are weighing a financial habit, a study plan, a career move, or a personal routine, What If? gives you a calm place to explore the trade-offs.</p><button onClick={begin} className="mt-9 flex items-center gap-2 rounded-full border border-[#3b3024]/15 bg-[#f5eee5] px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 hover:bg-[#ede3d6]">Try your first question <ArrowRight className="h-4 w-4" /></button></div></div></section>
      </main>

      <footer className="border-t border-[#3b3024]/10 bg-[#f0eae0]"><div className="container flex flex-col gap-5 py-8 text-sm text-[#6f6255] sm:flex-row sm:items-center sm:justify-between"><div><p className="font-bold text-[#3b3024]">What If<span className="text-[#d66b45]">.</span></p><p className="mt-1 text-xs">Explore your choices. See what could happen.</p></div><div className="flex items-center gap-5 text-xs font-semibold"><a href="#about" className="hover:text-[#3b3024]">About</a><a href="#examples" className="hover:text-[#3b3024]">Examples</a><button onClick={begin} className="hover:text-[#3b3024]">Start simulating</button></div><p className="text-xs">© 2026 What If? Simulator</p></div><div className="container pb-8 text-center text-[10px] text-[#8a7c6d]">Simulations are estimates and should not be considered financial, medical, academic, or professional advice.</div></footer>
    </div>
  );
}
