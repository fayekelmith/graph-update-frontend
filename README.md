# graph-update-frontend

A small **Bounty platform web client** (TypeScript). Every API function issues a
`fetch` to the companion Go backend,
[`graph-update-backend`](https://github.com/fayekelmith/graph-update-backend).
Together they are a stakgraph **cross-repo sync** test fixture: these `Request`
nodes should link (`CALLS`) to the backend's `Endpoint` nodes.

## Branches

- `main` — **initial state** (ingest target).
- `after` — **evolved state** (sync target): adds `assignBounty` +
  `fetchWorkspaceBounties`, renames the people calls to `/users`, and removes
  `deleteBounty` — mirroring the backend's `after` branch.

## Requests (`main`)

| Function             | Verb   | Path                       | Backend match        |
| -------------------- | ------ | -------------------------- | -------------------- |
| fetchBounties        | GET    | `/bounties`                | ✅                    |
| createBounty         | POST   | `/bounties`                | ✅                    |
| getBounty            | GET    | `/bounties/${id}`          | ✅                    |
| updateBounty         | PUT    | `/bounties/${id}`          | ✅                    |
| deleteBounty         | DELETE | `/bounties/${id}`          | ✅                    |
| fetchPeople          | GET    | `/people`                  | ✅                    |
| getPerson            | GET    | `/people/${id}`            | ✅                    |
| login                | POST   | `/auth/login`              | ✅                    |
| fetchNotifications   | GET    | `/notifications`           | ❌ dangling (no endpoint) |

## Requests (`after`)

Delta from `main`:

- **added** `assignBounty` → `POST /bounties/${id}/assign`
- **added** `fetchWorkspaceBounties` → `GET /workspaces/${id}/bounties`
- **renamed** `fetchPeople`/`getPerson` → `fetchUsers`/`getUser` (`/users`)
- **removed** `deleteBounty`
- `fetchNotifications` stays dangling

## Run

```bash
npm install
npm test
```
