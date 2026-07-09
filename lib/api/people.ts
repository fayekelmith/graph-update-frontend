const BASE = "http://localhost:8080";

export interface Person {
  id: string;
  name: string;
  email: string;
}

export async function fetchPeople(): Promise<Person[]> {
  const res = await fetch(`${BASE}/people`);
  return res.json();
}

export async function getPerson(id: string): Promise<Person> {
  const res = await fetch(`${BASE}/people/${id}`);
  return res.json();
}
