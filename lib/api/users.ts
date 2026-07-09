const BASE = "http://localhost:8080";

export interface User {
  id: string;
  name: string;
  email: string;
}

// Renamed from fetchPeople (/people -> /users).
export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${BASE}/users`);
  return res.json();
}

// Renamed from getPerson (/people/${id} -> /users/${id}).
export async function getUser(id: string): Promise<User> {
  const res = await fetch(`${BASE}/users/${id}`);
  return res.json();
}
