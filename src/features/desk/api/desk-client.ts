import { apiFetch, errorMessageFromBody, readResponseBody } from "@/shared/api/api-fetch";

export type DeskMachineStatus = {
  state: string;
  ready: boolean;
  url: string;
  instanceId: string | null;
};

function asStatus(body: unknown): DeskMachineStatus {
  const payload = (body ?? {}) as Partial<DeskMachineStatus>;
  return {
    state: String(payload.state ?? "unknown"),
    ready: Boolean(payload.ready),
    url: String(payload.url ?? "http://50.17.221.39"),
    instanceId: payload.instanceId ? String(payload.instanceId) : null,
  };
}

async function readDesk(path: string, init?: RequestInit): Promise<DeskMachineStatus> {
  const response = await apiFetch(path, init);
  const body = await readResponseBody(response);
  if (!response.ok) {
    throw new Error(errorMessageFromBody(body, "Could not reach OceanDesk"));
  }
  return asStatus(body);
}

export function getDeskStatus(): Promise<DeskMachineStatus> {
  return readDesk("/desk");
}

export function startDesk(): Promise<DeskMachineStatus> {
  return readDesk("/desk/start", { method: "POST" });
}

export function stopDesk(): Promise<DeskMachineStatus> {
  return readDesk("/desk/stop", { method: "POST" });
}
