import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChartColumn,
  FileCheck,
  Lightbulb,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Upload,
  X,
} from "lucide-react";

import Logo from "../components/Logo";
import ScoreRing from "../components/ScoreRing";

const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#about", label: "About" },
];

const steps = [
  {
    number: "01",
    title: "Upload your resume",
    description:
      "Drop in a PDF or DOCX. No forms to fill, no retyping your experience.",
  },
  {
    number: "02",
    title: "AI reads your profile",
    description:
      "CareerFit extracts your skills, projects and experience and compares them with each job description.",
  },
  {
    number: "03",
    title: "Get ranked matches",
    description:
      "See every opening ordered by fit score, with the reason behind each score.",
  },
];

const features = [
  {
    icon: Target,
    title: "Fit score for every job",
    description:
      "One clear percentage per opening, based on how your skills line up with what the role asks for.",
  },
  {
    icon: ChartColumn,
    title: "Skill gap analysis",
    description:
      "See which skills keep appearing in your target roles but are missing from your resume.",
  },
  {
    icon: FileCheck,
    title: "Resume suggestions",
    description:
      "Specific edits that would raise your score for a role, not generic resume advice.",
  },
];

const sampleSkills = ["Python", "FastAPI", "SQL", "REST APIs", "Git"];
const sampleMissing = ["Docker", "Redis"];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-canvas/85 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-brand-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Link
            to="/login"
            className="text-sm font-semibold text-slate-600 transition hover:text-brand-600"
          >
            Log in
          </Link>
          <Link to="/signup" className="btn-dark">
            Get started
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-5 pb-6 pt-3 md:hidden">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-semibold text-slate-700"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Link to="/login" className="btn-secondary">
              Log in
            </Link>
            <Link to="/signup" className="btn-primary">
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function SampleCard() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-brand-900/10 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-slate-400">
              SAMPLE RESULT
            </span>
            <h3 className="mt-2 text-xl font-bold">Backend Developer</h3>
            <p className="mt-1 text-sm text-slate-500">
              Northwind Labs · Bengaluru
            </p>
          </div>
          <ScoreRing value={86} size={92} />
        </div>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-brand-400 to-brand-600" />
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            Skills you already have
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {sampleSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 rounded-md bg-brand-50 px-2.5 py-1.5 text-xs font-semibold text-brand-700"
              >
                <Check size={12} />
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            Skills to add
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {sampleMissing.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-3 rounded-xl bg-brand-50 p-4 text-brand-700">
          <Lightbulb size={18} className="mt-0.5 shrink-0" />
          <div>
            <strong className="text-sm text-brand-900">Why this score?</strong>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Your backend experience is a strong match. Adding Docker and
              Redis could improve your fit.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl sm:-left-6">
        <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-brand-600">
          <TrendingUp size={18} />
        </span>
        <div>
          <strong className="block text-sm">Strong match</strong>
          <span className="text-xs text-slate-500">Ready to apply</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-0 size-[480px] rounded-full bg-brand-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 size-[420px] rounded-full bg-brand-100/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-14 sm:px-8 lg:grid-cols-2 lg:pt-24">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} />
            AI-POWERED RESUME AND JOB MATCHING
          </span>

          <h1 className="mt-6 text-[clamp(2.5rem,5.5vw,4rem)] font-extrabold leading-[1.06] tracking-tight">
            Know how well you{" "}
            <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
              fit the job
            </span>{" "}
            before you apply.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Upload your resume once. CareerFit reads your skills, scores you
            against every opening, and shows exactly what is missing for the
            roles you want.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/signup" className="btn-primary px-6 py-3.5">
              <Upload size={17} />
              Upload your resume
            </Link>
            <a href="#how-it-works" className="btn-secondary px-6 py-3.5">
              See how it works
              <ArrowRight size={16} />
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
            {["No manual forms", "Instant fit score", "Actionable insights"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check size={16} className="text-brand-600" />
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        <SampleCard />
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-ink py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <span className="section-label text-brand-300">How it works</span>
        <h2 className="mt-4 max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">
          Three steps from resume to shortlist
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-brand-400/50 hover:bg-white/[0.07]"
            >
              <span className="grid size-11 place-items-center rounded-full bg-brand-600 text-sm font-bold">
                {step.number}
              </span>
              <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">Smarter job search</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Stop guessing which jobs are{" "}
            <span className="text-brand-600">worth your time</span>
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Every match comes with an explanation, so you know what to apply
            for today and what to learn next.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5"
            >
              <span className="grid size-13 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon size={22} />
              </span>
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {description}
              </p>
              <Link
                to="/signup"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-brand-600"
              >
                Learn more
                <ArrowRight
                  size={14}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Analysis() {
  const tips = [
    "Add Docker and Redis to your skills section",
    "Quantify impact in your project bullets",
    "Move your strongest backend project to the top",
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <span className="section-label">Built for your career</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Know what to improve before you send your next application.
          </h2>
          <p className="mt-4 max-w-lg leading-7 text-slate-600">
            CareerFit turns your resume into useful, job-specific insights
            instead of generic advice.
          </p>
          <Link to="/signup" className="btn-primary mt-8 px-6 py-3.5">
            Analyze my resume
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-canvas p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-widest text-slate-400">
              SAMPLE SUGGESTIONS
            </span>
            <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
              +9% fit
            </span>
          </div>

          <ul className="mt-5 space-y-3">
            {tips.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-700"
              >
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                  <Check size={12} />
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section id="about" className="scroll-mt-20 px-5 py-24 sm:px-8">
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 overflow-hidden rounded-3xl bg-brand-900 px-8 py-14 text-white sm:px-14 md:flex-row md:items-center">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-brand-600/30 blur-3xl" />

        <div className="relative max-w-xl">
          <span className="section-label text-brand-300">
            Your next career move
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Make every application count.
          </h2>
          <p className="mt-4 leading-7 text-brand-100/80">
            Find the right roles, understand your gaps, and apply with
            confidence.
          </p>
          <Link
            to="/signup"
            className="btn mt-8 bg-white px-6 py-3.5 text-brand-800 hover:-translate-y-0.5 hover:bg-brand-50"
          >
            Get started free
            <ArrowRight size={16} />
          </Link>
        </div>

        <ShieldCheck
          size={110}
          strokeWidth={1}
          className="relative hidden text-brand-300/70 md:block"
        />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:px-8 md:flex-row md:text-left">
        <Logo />
        <p className="text-sm text-slate-500">Make every application count.</p>
        <span className="text-xs text-slate-400">
          © 2026 CareerFit. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <Analysis />
      <CallToAction />
      <Footer />
    </div>
  );
}
