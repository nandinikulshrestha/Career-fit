
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import API from "../services/api";

import {
  Check,
  ChevronDown,
  FileText,
  Layers,
  Lightbulb,
  MapPin,
  Search,
  Target,
  TrendingUp,
  Upload,
} from "lucide-react";

import AppHeader from "../components/AppHeader";
import ScoreRing from "../components/ScoreRing";
import { getUser } from "../utils/auth";
import { mockMatches, resumeTips } from "../data/mockMatches";

// Existing sample job matches
const matches = mockMatches;
const USING_SAMPLE_DATA = true;

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
        <Icon size={20} />
      </span>
      <div>
        <p className="text-2xl font-extrabold leading-none">{value}</p>
        <p className="mt-1.5 text-xs font-medium text-slate-500">{label}</p>
      </div>
    </div>
  );
}

function MatchCard({ job }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5 sm:p-6">
      <div className="flex items-start gap-5">
        <ScoreRing value={job.score} size={76} stroke={7} />

        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold">{job.title}</h3>

          <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-slate-500">
            <span>{job.company}</span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={13} />
              {job.location}
            </span>
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {job.matched.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700"
              >
                <Check size={11} />
                {skill}
              </span>
            ))}

            {job.missing.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700"
              >
                + {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600"
      >
        Why this score?
        <ChevronDown
          size={15}
          className={`transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <p className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          {job.reason}
        </p>
      )}
    </article>
  );
}

export default function Dashboard() {
  const user = getUser();
  const firstName = (user?.fullName || user?.name || "there").split(" ")[0];

  const location = useLocation();

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("score");

  const [analysis, setAnalysis] = useState(
    location.state?.analysis || null
  );

  const [analysisLoading, setAnalysisLoading] = useState(true);

  // Fetch resume analysis from backend
  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        if (location.state?.analysis) {
          setAnalysis(location.state.analysis);
          return;
        }

        const response = await API.get("/resume/analysis");

        setAnalysis(response.data.analysis);
      } catch (error) {
        console.error("Error fetching ATS analysis:", error);
      } finally {
        setAnalysisLoading(false);
      }
    };

    fetchAnalysis();
  }, [location.state]);

  const visibleMatches = useMemo(() => {
    const q = query.trim().toLowerCase();

    return matches
      .filter(
        (job) =>
          !q ||
          job.title.toLowerCase().includes(q) ||
          job.company.toLowerCase().includes(q)
      )
      .sort((a, b) =>
        sortBy === "score"
          ? b.score - a.score
          : a.company.localeCompare(b.company)
      );
  }, [query, sortBy]);

  const stats = useMemo(() => {
    const total = matches.length;
    const best = Math.max(...matches.map((m) => m.score));
    const average = Math.round(
      matches.reduce((sum, m) => sum + m.score, 0) / total
    );

    return { total, best, average };
  }, []);

  const skillGaps = useMemo(() => {
    const counts = {};

    matches.forEach((job) =>
      job.missing.forEach((skill) => {
        counts[skill] = (counts[skill] || 0) + 1;
      })
    );

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, []);

  return (
    <div className="min-h-screen">
      <AppHeader />

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Hi {firstName}, here are your matches
            </h1>

            <p className="mt-2 text-slate-600">
              Ranked by how well your resume fits each opening.
            </p>
          </div>

          <Link to="/upload" className="btn-secondary">
            <Upload size={16} />
            Replace resume
          </Link>
        </div>

        {/* ATS Resume Analysis */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-800">
            Resume ATS Analysis
          </h2>

          {analysisLoading ? (
            <p className="mt-4 text-sm text-slate-500">
              Loading your resume analysis...
            </p>
          ) : analysis ? (
            <>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <ScoreRing
                  value={analysis.scoreBreakdown?.atsScore ?? 0}
                  size={110}
                  stroke={9}
                />

                <div>
                  <p className="text-3xl font-extrabold text-slate-800">
                    {analysis.scoreBreakdown?.atsScore ?? 0}/100
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    ATS Compatibility Score
                  </p>

                  <p className="mt-2 text-sm font-semibold text-brand-600">
                    Overall Grade: {analysis.grade || "Not available"}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Content Score", analysis.scoreBreakdown?.contentScore],
                  ["Impact Score", analysis.scoreBreakdown?.impactScore],
                  ["Structure Score", analysis.scoreBreakdown?.structureScore],
                  ["Skills Score", analysis.scoreBreakdown?.skillsScore],
                ].map(([label, score]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-slate-50 p-4"
                  >
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-2 text-2xl font-bold">
                      {score ?? 0}%
                    </p>
                  </div>
                ))}
              </div>

              {analysis.summary && (
                <div className="mt-6 rounded-xl bg-slate-50 p-4">
                  <h3 className="font-bold">Analysis Summary</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {analysis.summary}
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="mt-4">
              <p className="text-sm text-slate-500">
                No resume analysis found. Please upload your resume first.
              </p>

              <Link to="/upload" className="btn-secondary mt-4 inline-flex">
                <Upload size={16} />
                Upload Resume
              </Link>
            </div>
          )}
        </section>

        {/* Existing sample data message */}
        {USING_SAMPLE_DATA && (
          <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-800">
            Showing sample data. Connect the matches API to see real results.
          </p>
        )}

        {/* Existing dashboard statistics */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <StatCard icon={Layers} label="Jobs matched" value={stats.total} />
          <StatCard icon={Target} label="Best fit score" value={`${stats.best}%`} />
          <StatCard icon={TrendingUp} label="Average fit" value={`${stats.average}%`} />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.8fr_1fr]">
          <section>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by role or company"
                  className="input"
                  aria-label="Search matches"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort matches"
                className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-600/10"
              >
                <option value="score">Sort: Best fit</option>
                <option value="company">Sort: Company A-Z</option>
              </select>
            </div>

            <div className="mt-5 space-y-4">
              {visibleMatches.length ? (
                visibleMatches.map((job) => (
                  <MatchCard key={job.id} job={job} />
                ))
              ) : (
                <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                  No matches for "{query}".
                </p>
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-bold">Top skill gaps</h2>

              <p className="mt-1 text-xs text-slate-500">
                Skills that keep showing up in your matches
              </p>

              <ul className="mt-5 space-y-4">
                {skillGaps.map(([skill, count]) => (
                  <li key={skill}>
                    <div className="flex justify-between text-sm font-medium">
                      <span>{skill}</span>

                      <span className="text-slate-400">
                        {count} {count === 1 ? "job" : "jobs"}
                      </span>
                    </div>

                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{
                          width: `${(count / matches.length) * 100}%`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 font-bold">
                <Lightbulb size={17} className="text-brand-600" />
                Resume suggestions
              </h2>

              <ul className="mt-4 space-y-3">
                {resumeTips.map((tip) => (
                  <li
                    key={tip}
                    className="flex gap-3 text-sm leading-6 text-slate-600"
                  >
                    <FileText size={16} className="mt-1 shrink-0 text-brand-600" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
