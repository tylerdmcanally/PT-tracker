# AFT Tracker handoff inbox

Coaching appends approved requests below. Development replies in [RECEIPTS.md](RECEIPTS.md) using the same ID. Templates are examples only. An empty Entries section means no requests have been posted.

## Before posting

- This branch and its Git history are public. Include only the minimum approved app changes. Omit personal records, results, health data, coaching rationale, private identifiers, private links, credentials and private commit SHAs. Keep commit messages public-safe too.
- Verify the exact decision on private coaching main. Fetch public main and handoffs from tylerdmcanally/PT-tracker, then verify the public baseline. Stop if evidence is missing or mismatched.
- With explicit permission, append to this file on handoffs only. Use a unique ID. Append corrections under a new ID referencing the superseded request. Never merge this branch into main or force-push. If the branch moves, fetch again and reconcile before retrying.
- A request does not authorize an app release. Coaching handles private closeout after checking the matching receipt.

## Request template

```markdown
### <unique request ID> — <UTC date>

- Supersedes none or <prior ID>
- Public-safe handoff approved by the user — <yes>
- Exact decision verified on private coaching main — <yes>
- Public baseline — <full public main SHA>, <program>, <effective date>, <build/cache>, <schema>
- Target — <program and effective date>
- Approved edits — <session, exercise ID, order, required or optional, setup, load, sets, reps, RPE and conditions as applicable>
- Preserve — <unchanged items and inactive proposals>
- Acceptance checks — <expected app behavior>
```

## Entries
