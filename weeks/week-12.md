# Week 12: Agent reliability

**Phase:** Phase 3 — Agent Engineering  
**Status:** Not started  
**Suggested effort:** 7–9 focused hours across flexible sessions

## Outcome
Make agent behaviour bounded, inspectable and recoverable.

## Learning objectives
- [ ] Retries
- [ ] timeouts
- [ ] idempotency
- [ ] tool errors
- [ ] loop detection
- [ ] budgets
- [ ] approval gates
- [ ] fallbacks and test doubles.

## Hands-on lab
**Deliverable:** Agent reliability test suite

Create failure-injection tests for unavailable tools, malformed arguments, timeouts, repeated calls and ambiguous requests. Assert safe stopping and clear reporting.

### Engineering expectations
- Start with a small working baseline.
- Inspect inputs, outputs and intermediate state.
- Add at least three test cases, including an edge/failure case.
- Record one limitation and one alternative approach.
- Do not add a framework unless you can explain what complexity it removes.

## Questions to answer in your own words
- [ ] What can be retried safely?
- [ ] What actions need idempotency?
- [ ] How do we stop an agent repeating work?

## Documentation and portfolio
Failure-mode table, tests and reliability design notes.

Suggested resources:
- Provider production guidance
- distributed-systems retry/idempotency concepts.

## Weekly progress tracker
- [ ] Learning objectives reviewed
- [ ] Concepts studied and explained in my own words
- [ ] Hands-on lab implemented
- [ ] Tests / experiments run
- [ ] Trade-offs and limitations documented
- [ ] Weekly revision completed
- [ ] Learning note committed to the repository
- [ ] Public write-up considered (only if there is a useful insight)

## Weekly review
**What can I now explain without notes?**

_Write here._

**What did I build and observe?**

_Write here._

**What alternatives did I consider, and why did I choose this approach?**

_Write here._

**What remains unclear?**

_Write here._

**Next week's prerequisite / carry-over:**

_Write here._

---
[Programme overview](../ROADMAP.md) · [Progress dashboard](../dashboard/)
