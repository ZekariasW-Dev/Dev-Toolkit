# License Choice

No final license is selected in this change. The owner must decide before a public release or copied/redistributed upstream material is claimed.

## Options

### MIT

Permits reuse, modification, and distribution with notice and no warranty. It is short and commonly used for developer tooling.

### Apache-2.0

Permits reuse and modification, includes an express patent grant and termination terms, and requires preserved notices. It is stronger than MIT for patent and NOTICE obligations.

### GPL-3.0

Requires derivative software distributed with it to make corresponding source available under GPL terms. It may reduce adoption for proprietary or closed-source integration and is a notable legal policy choice.

### Proprietary / All Rights Reserved

Preserves maximum control but prevents unlicensed reuse and may limit community contribution and redistribution.

## Recommendation

MIT is the practical default recommendation for a permissive, reusable engineering toolkit, provided the owner is also comfortable with the contribution and downstream-use terms. Apache-2.0 may be preferable if explicit patent and NOTICE terms are important. GPL-3.0 is not recommended unless reciprocal-source distribution is a deliberate project goal.

The recommendation is not a license grant or legal advice.

## Required owner decision

The owner must confirm:

- the selected license
- copyright holder and year
- whether third-party generated assets or upstream concepts require additional notices
- whether package publishing is permitted

Do not generate `LICENSE` or change package metadata until this decision is recorded.
