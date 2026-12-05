import { useRef, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader2, Video } from "lucide-react";

import { createMeeting } from "../api/meetings";
import ThemeToggle from "../components/ThemeToggle";

export default function NewLiveMeeting() {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.returnTo === "/" ? "/" : "/meetings";

  const [title, setTitle] = useState("");
  const [isLaunching, setIsLaunching] = useState(false);
  const [error, setError] = useState("");
  const launchInFlight = useRef(false);
  const trimmedTitle = title.trim();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmedTitle || launchInFlight.current) return;

    launchInFlight.current = true;
    setIsLaunching(true);
    setError("");
    try {
      const meeting = await createMeeting({
        title: trimmedTitle,
        description: "Live session with camera, mic, real-time transcription, and live recording.",
        meeting_date: new Date().toISOString(),
      });
      navigate(`/meetings/${meeting.id}/room`, { replace: true });
    } catch {
      setError("Unable to start the meeting. Please try again.");
    } finally {
      launchInFlight.current = false;
      setIsLaunching(false);
    }
  }

  return (
    <main className="app-ambient grid min-h-dvh place-items-center bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="w-full max-w-md">
        <div className="mb-3 flex justify-end">
          <ThemeToggle />
        </div>
        <section aria-labelledby="new-meeting-heading" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 grid size-10 place-items-center rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-400/12 dark:text-indigo-300">
            <Video aria-hidden="true" className="size-5" />
          </div>
          <h1 id="new-meeting-heading" className="workspace-display text-3xl leading-tight">
            Name your meeting
          </h1>
          <p id="meeting-name-help" className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Use a name you’ll recognize when you look for the recording later.
          </p>

          <form onSubmit={handleSubmit} className="mt-6">
            <label htmlFor="live-meeting-title" className="mb-2 block text-sm font-semibold">
              Meeting name
            </label>
            <input
              id="live-meeting-title"
              aria-describedby="meeting-name-help"
              autoComplete="off"
              autoFocus
              required
              maxLength={255}
              disabled={isLaunching}
              placeholder="e.g. Project kickoff"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:opacity-70 dark:border-slate-800 dark:bg-slate-950"
            />
            {error && <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-300">{error}</p>}

            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => navigate(returnTo, { replace: true })}
                disabled={isLaunching}
                className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-800 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!trimmedTitle || isLaunching}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLaunching && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
                {isLaunching ? "Starting meeting…" : "Start meeting"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
