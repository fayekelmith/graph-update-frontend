import { useEffect, useState } from "react";
import { fetchBounties, type Bounty } from "../lib/api/bounties";

export function useBounties() {
  const [bounties, setBounties] = useState<Bounty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBounties()
      .then(setBounties)
      .finally(() => setLoading(false));
  }, []);

  return { bounties, loading };
}
