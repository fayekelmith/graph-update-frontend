import { describe, it, expect, vi, afterEach } from "vitest";
import { fetchBounties, createBounty } from "../lib/api/bounties";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("bounties api", () => {
  it("fetchBounties requests /bounties", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ json: async () => [] });
    vi.stubGlobal("fetch", fetchMock);

    await fetchBounties();

    expect(fetchMock).toHaveBeenCalledWith("http://localhost:8080/bounties");
  });

  it("createBounty POSTs to /bounties", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ json: async () => ({ id: "1" }) });
    vi.stubGlobal("fetch", fetchMock);

    await createBounty({ title: "x", amount: 1 });

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:8080/bounties",
      expect.objectContaining({ method: "POST" }),
    );
  });
});
