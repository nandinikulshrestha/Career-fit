
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CircleAlert,
  CloudUpload,
  FileText,
  LoaderCircle,
  ScanSearch,
  Target,
  Trash2,
  Lightbulb,
} from "lucide-react";

import API from "../services/api";
import AppHeader from "../components/AppHeader";

const MAX_SIZE_MB = 5;
const ALLOWED_EXTENSIONS = ["pdf", "docx"];

const nextSteps = [
  { icon: ScanSearch, text: "We read your skills, projects and experience" },
  { icon: Target, text: "Each job opening gets a fit score" },
  { icon: Lightbulb, text: "You get the gaps and what to fix first" },
];

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function validate(file) {
  const ext = file.name.split(".").pop().toLowerCase();

  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return "Only PDF or DOCX files are supported.";
  }

  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return `File must be smaller than ${MAX_SIZE_MB} MB.`;
  }

  return "";
}

export default function UploadResume() {
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const selectFile = (selected) => {
    if (!selected) return;

    const problem = validate(selected);
    setError(problem);
    setFile(problem ? null : selected);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    selectFile(e.dataTransfer.files?.[0]);
  };

  const handleUpload = async () => {
    if (!file) return;

    const body = new FormData();
    body.append("resume", file);

    setError("");
    setUploading(true);
    setProgress(0);

    try {
      const response = await API.post("/resume/upload", body, {
        onUploadProgress: (e) => {
          if (e.total) {
            setProgress(
              Math.round((e.loaded / e.total) * 100)
            );
          }
        },
      });

      navigate("/dashboard", {
        state: {
          analysis: response.data.analysis,
        },
      });

    } catch (err) {
      setError(
        err.response?.data?.message || "Upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <AppHeader />

      <main className="mx-auto grid max-w-5xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.6fr_1fr]">
        <section>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Upload your resume
          </h1>

          <p className="mt-2 text-slate-600">
            Upload once. We use it to score you against every opening.
          </p>

          {!file ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className={`mt-8 rounded-3xl border-2 border-dashed p-10 text-center transition sm:p-14 ${
                dragging
                  ? "border-brand-600 bg-brand-50"
                  : "border-slate-300 bg-white hover:border-brand-400"
              }`}
            >
              <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <CloudUpload size={30} />
              </span>

              <p className="mt-5 font-semibold">
                Drag and drop your resume here
              </p>

              <p className="mt-1 text-sm text-slate-500">
                PDF or DOCX, up to {MAX_SIZE_MB} MB
              </p>

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="btn-secondary mt-6"
              >
                Browse files
              </button>

              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.docx"
                className="hidden"
                onChange={(e) => selectFile(e.target.files?.[0])}
              />
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <FileText size={24} />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{file.name}</p>
                  <p className="text-sm text-slate-500">
                    {formatSize(file.size)}
                  </p>
                </div>

                {!uploading && (
                  <button
                    onClick={() => setFile(null)}
                    aria-label="Remove file"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>

              {uploading && (
                <div className="mt-6">
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-brand-600 transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    {progress < 100
                      ? `Uploading ${progress}%`
                      : "Analyzing your resume..."}
                  </p>
                </div>
              )}

              <button
                onClick={handleUpload}
                disabled={uploading}
                className="btn-primary mt-6 w-full"
              >
                {uploading && (
                  <LoaderCircle size={16} className="animate-spin" />
                )}

                {uploading ? "Please wait..." : "Analyze my resume"}
              </button>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-600"
            >
              <CircleAlert size={16} />
              {error}
            </p>
          )}
        </section>

        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-bold">What happens next</h2>

          <ul className="mt-5 space-y-5">
            {nextSteps.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex gap-3 text-sm text-slate-600"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon size={17} />
                </span>

                <span className="pt-1.5">{text}</span>
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </div>
  );
}
