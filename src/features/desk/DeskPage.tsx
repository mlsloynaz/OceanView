import { useCallback, useEffect, useState } from "react";
import { getDeskStatus, startDesk, stopDesk, type DeskMachineStatus } from "./api/desk-client";

const POLL_MS = 4000;

function stateLabel(status: DeskMachineStatus | null): string {
  if (!status) return "Checking";
  if (status.ready) return "Ready";
  if (status.state === "running") return "Starting desk";
  if (status.state === "pending") return "Starting machine";
  if (status.state === "stopping") return "Stopping";
  if (status.state === "stopped") return "Stopped";
  if (status.state === "missing") return "Machine not found";
  return status.state;
}

export function DeskPage() {
  const [status, setStatus] = useState<DeskMachineStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const next = await getDeskStatus();
      setStatus(next);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load OceanDesk");
    }
  }, []);

  useEffect(() => {
    void load();
    const id = window.setInterval(() => void load(), POLL_MS);
    return () => window.clearInterval(id);
  }, [load]);

  async function onStart() {
    setBusy(true);
    setError(null);
    try {
      setStatus(await startDesk());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start OceanDesk");
    } finally {
      setBusy(false);
    }
  }

  async function onStop() {
    if (!window.confirm("Stop the OceanDesk machine? Open desk tabs will disconnect.")) {
      return;
    }
    setBusy(true);
    setError(null);
    try {
      setStatus(await stopDesk());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not stop OceanDesk");
    } finally {
      setBusy(false);
    }
  }

  function onOpen() {
    const url = status?.url || "http://50.17.221.39";
    window.open(url, "oceandesk");
  }

  const running = status?.state === "running" || status?.state === "pending";
  const stopped = status?.state === "stopped" || status?.state === "stopping";

  return (
    <div className="w-full max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-ocean-foam sm:text-4xl">Desk</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ocean-sand">
          Start the OceanDesk machine, then open the desk in a separate tab. After a start, wait
          about one minute until the status is Ready.
        </p>
      </div>

      <section className="rounded-xl border border-ocean-mid/50 bg-ocean-surface px-5 py-4 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-ocean-foam">Machine</h2>
            <p className="mt-1 text-sm text-ocean-sand">
              Fixed address {status?.url ?? "http://50.17.221.39"}
            </p>
          </div>
          <p className="font-display text-2xl font-semibold text-ocean-teal">{stateLabel(status)}</p>
        </div>

        {error ? (
          <p className="mt-3 text-ocean-danger" role="alert">
            {error}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void onStart()}
            disabled={busy || running}
            className="rounded-md bg-ocean-teal px-4 py-2 text-sm font-semibold text-ocean-deep disabled:opacity-50"
          >
            Start
          </button>
          <button
            type="button"
            onClick={() => void onStop()}
            disabled={busy || stopped || !status}
            className="rounded-md border border-ocean-mid/50 px-4 py-2 text-sm font-semibold text-ocean-sand hover:bg-ocean-mid/40 disabled:opacity-50"
          >
            Stop
          </button>
          <button
            type="button"
            onClick={onOpen}
            disabled={!status?.ready}
            className="rounded-md border border-ocean-teal/60 px-4 py-2 text-sm font-semibold text-ocean-teal hover:bg-ocean-mid/40 disabled:opacity-50"
          >
            Open OceanDesk
          </button>
        </div>

        <p className="mt-4 text-sm text-ocean-sand">
          Running costs about $0.02 per hour. Stopped, the leftover disk, IP, and secret stay about
          $5 a month. Start and stop from this page add about $0.
        </p>
      </section>
    </div>
  );
}
