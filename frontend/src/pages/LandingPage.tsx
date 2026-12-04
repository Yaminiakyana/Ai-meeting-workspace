import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  AudioLines,
  Bot,
  Brain,
  CheckCircle2,
  Database,
  FileAudio,
  Loader2,
  Mail,
  Milestone,
  Play,
  Sparkles,
  Users,
} from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useWarmApi } from "../hooks/useWarmApi";
import ThemeToggle from "../components/ThemeToggle";

const waveform = [10, 16, 20, 12, 32, 18, 26, 37, 22, 12, 16, 30, 40, 22, 29, 13, 18, 34, 26, 18, 12, 30, 39, 22, 32, 14, 25, 34, 17, 12, 25, 16];

export default function LandingPage() {
  const navigate = useNavigate();
  const continueAsGuest = useAuthStore((state) => state.continueAsGuest);
  const [guestLoading, setGuestLoading] = useState(false);
  const [guestError, setGuestError] = useState(false);
  useWarmApi();

  async function handleStartGuest() {
    setGuestError(false);
    setGuestLoading(true);
    try {
      await continueAsGuest();
      navigate("/");
    } catch {
      setGuestError(true);
    } finally {
      setGuestLoading(false);
    }
  }

  return (
    <div className="app-ambient min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 selection:bg-indigo-600 selection:text-white transition-colors duration-150">
      {guestError && (
        <p role="alert" className="fixed inset-x-4 bottom-4 z-50 mx-auto w-fit rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 shadow-lg dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100">
          Guest mode couldn’t connect. Please try again.
        </p>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 dark:border-slate-800/80 dark:bg-slate-900/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="flex size-8 shrink-0 sm:size-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[13px] leading-tight font-extrabold tracking-tight text-slate-900 sm:text-base dark:text-white">
                AI Meeting Workspace
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            {/* Appearance */}
            <ThemeToggle />

            {/* Try Without Account Button */}
            <button
              onClick={handleStartGuest}
              disabled={guestLoading}
              className="hidden cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {guestLoading && <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />}
              Try Without Account
            </button>

            {/* Log In Button */}
            <button
              onClick={() => navigate("/login")}
              className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold whitespace-nowrap text-slate-700 sm:px-4 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              Sign In
            </button>

            {/* Create Account Button */}
            <button
              onClick={() => navigate("/login?tab=register")}
              className="hidden min-[360px]:inline-flex rounded-xl bg-indigo-600 px-2.5 py-2 text-xs font-semibold whitespace-nowrap text-white sm:px-4 shadow-md shadow-indigo-600/30 transition hover:bg-indigo-500 cursor-pointer"
            >
              Create Account
            </button>
          </div>
        </div>
      </header>

      <section className="workspace-line border-b px-5 py-12 sm:px-8 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.04fr_1fr] lg:gap-14">
          <div>
            <h1 className="workspace-display text-[clamp(2.5rem,10vw,3rem)] leading-[1.02] text-slate-950 sm:text-6xl lg:text-[clamp(3.5rem,5.15vw,5.1rem)] dark:text-white">
              Your meetings, <span className="block text-indigo-600 dark:text-indigo-300">made searchable.</span>
            </h1>
            <p className="mt-6 max-w-[43ch] text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
              Host a live call or upload a recording. Get a transcript, capture decisions and action items, and ask questions across past meetings.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/login?tab=register")}
                className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Create Account <ArrowRight aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                onClick={handleStartGuest}
                disabled={guestLoading}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition hover:border-indigo-400 disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              >
                {guestLoading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                {guestLoading ? "Starting Guest Mode…" : "Explore as Guest"}
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Guest sessions are temporary. Create an account to save your work.
            </p>
          </div>

          <figure className="meeting-preview rounded-3xl p-3 sm:p-7 lg:p-9" aria-label="Example meeting brief">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-indigo-900/12 dark:border-slate-800 dark:bg-slate-950">
              <div className="workspace-line flex items-center gap-3 border-b px-4 py-4 sm:px-5">
                <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-400/12 dark:text-indigo-300">
                  <AudioLines aria-hidden="true" className="size-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Meeting brief</p>
                  <p className="text-base font-semibold tracking-tight text-slate-950 dark:text-white">Design review</p>
                </div>
              </div>
              <div className="space-y-5 p-4 sm:p-5">
                <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-900">
                  <div className="flex h-10 items-center justify-between gap-0.5" aria-hidden="true">
                    {waveform.map((height, index) => (
                      <span
                        key={index}
                        className={`max-w-2 flex-1 rounded-full ${index < 18 ? "bg-indigo-500 dark:bg-indigo-400" : "bg-indigo-200 dark:bg-indigo-800"}`}
                        style={{ height }}
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[10px] text-slate-600 dark:text-slate-400">
                    <span>08:24</span><span>16:08</span>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:gap-5">
                  <div className="text-sm">
                    <p className="font-semibold text-slate-950 dark:text-white">Decision</p>
                    <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">Ship the shorter onboarding flow in the next release.</p>
                  </div>
                  <div className="workspace-line border-t pt-3 sm:max-w-36 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">Action item</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">Update the prototype for Friday’s review.</p>
                  </div>
                </div>
              </div>
            </div>
            <figcaption className="mt-3 text-right text-[11px] font-semibold text-indigo-900 dark:text-indigo-200">
              Example meeting brief
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Architecture & Pipeline Showcase */}
      <section className="workspace-line border-b bg-white px-6 py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="workspace-display text-4xl text-slate-900 dark:text-white">
              From audio to answers
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-xs text-slate-600 dark:text-slate-400">
              From raw audio ingestion to vector embeddings and conversational retrieval.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                icon: FileAudio,
                title: "Audio Processing",
                desc: "Upload MP3, WAV, M4A, or MP4. Asynchronous processing with Celery and Range streaming.",
              },
              {
                step: "02",
                icon: Users,
                title: "Speech & Diarization",
                desc: "Whisper word-level speech-to-text combined with Pyannote speaker clustering and stabilization.",
              },
              {
                step: "03",
                icon: Brain,
                title: "AI Summaries & Actions",
                desc: "Automatic executive briefs, action items with owners and deadlines, and decision tracking.",
              },
              {
                step: "04",
                icon: Bot,
                title: "Vector Search & RAG",
                desc: "Semantic chunking and embeddings. Ask natural language questions with [MM:SS] citations.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="relative rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60 p-6 shadow-xs"
                >
                  <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    {item.step}
                  </span>
                  <div className="mt-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Product Capabilities
            </h2>
            <p className="workspace-display mt-2 text-4xl text-slate-900 dark:text-white">
              Everything Needed for Modern Meeting Intelligence
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Play,
                title: "Synchronized Playback",
                desc: "Jump straight from any transcript line, action item, or AI response directly to the exact second in the audio recording.",
              },
              {
                icon: CheckCircle2,
                title: "Action Item Extraction",
                desc: "Tasks, assignees, priorities, and deadlines are extracted automatically with interactive checkbox tracking.",
              },
              {
                icon: Milestone,
                title: "Decision Tracking",
                desc: "Centralized log of key agreements, architectural choices, and team consensus with timestamp references.",
              },
              {
                icon: Bot,
                title: "RAG AI Assistant",
                desc: "Ask questions across a single meeting or hundreds of past meetings. Answers cite exact [MM:SS] timestamps.",
              },
              {
                icon: Mail,
                title: "Follow-Up Emails",
                desc: "Generate complete, polished meeting recap emails with action items and recipients in a single click.",
              },
              {
                icon: Database,
                title: "Storage Choice",
                desc: "Guest mode for private zero-storage exploration, or permanent account storage with PostgreSQL.",
              },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-900/40 p-6 shadow-xs transition hover:border-indigo-300 dark:hover:border-slate-700"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-indigo-600 dark:bg-slate-800 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-bold text-slate-900 dark:text-white">{f.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 px-6 py-12 text-center">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          Get Started with AI Meeting Workspace
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          Choose to test instantly as a guest or create an account for permanent storage.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleStartGuest}
            disabled={guestLoading}
            className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-2.5 text-xs font-bold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 cursor-pointer"
          >
            {guestLoading ? "Starting Guest..." : "Try Without Account (Guest Demo)"}
          </button>
          <button
            onClick={() => navigate("/login?tab=register")}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-600/30 hover:bg-indigo-500 cursor-pointer"
          >
            Create Permanent Account
          </button>
        </div>

        <p className="mt-8 text-[11px] text-slate-500">
          AI Meeting Workspace © 2026. Built with Speech AI, Diarization, and RAG.
        </p>
      </footer>
    </div>
  );
}
