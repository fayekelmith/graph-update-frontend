const BASE = "http://localhost:8080";

export interface Bounty {
  id: string;
  title: string;
  amount: number;
  status: string;
}

export async function fetchBounties(): Promise<Bounty[]> {
  const res = await fetch(`${BASE}/bounties`);
  return res.json();
}

export async function createBounty(input: { title: string; amount: number }): Promise<Bounty> {
  const res = await fetch(`${BASE}/bounties`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return res.json();
}

export async function getBounty(id: string): Promise<Bounty> {
  const res = await fetch(`${BASE}/bounties/${id}`);
  return res.json();
}

export async function updateBounty(id: string, input: { title: string }): Promise<Bounty> {
  const res = await fetch(`${BASE}/bounties/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return res.json();
}

// New in the evolved state: assign a bounty to a person.
export async function assignBounty(id: string, personId: string): Promise<Bounty> {
  const res = await fetch(`${BASE}/bounties/${id}/assign`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ personId }),
  });
  return res.json();
}
