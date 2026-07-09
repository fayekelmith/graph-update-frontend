import type { Bounty } from "./bounties";

const BASE = "http://localhost:8080";

// New in the evolved state: matches the backend's GET /workspaces/{id}/bounties.
export async function fetchWorkspaceBounties(workspaceId: string): Promise<Bounty[]> {
  const res = await fetch(`${BASE}/workspaces/${workspaceId}/bounties`);
  return res.json();
}
