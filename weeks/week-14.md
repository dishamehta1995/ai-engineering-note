# Week 14: Observability and debugging

**Phase:** Phase 4 — Production AI Engineering  
**Status:** Not started  
**Suggested effort:** 7–9 focused hours across flexible sessions

## Outcome
Make agent executions explainable after the fact.

## Learning objectives
- [ ] Structured logs
- [ ] traces
- [ ] spans
- [ ] correlation IDs
- [ ] prompt/tool versioning
- [ ] token usage
- [ ] latency breakdown
- [ ] error taxonomy and sensitive-data redaction.

## Hands-on lab
**Deliverable:** Trace viewer / structured run logs

Instrument the project so one run shows model calls, tool calls, timings, token usage when available, errors and final outcome. Redact secrets and sensitive content.

### Engineering expectations
- Start with a small working baseline.
- Inspect inputs, outputs and intermediate state.
- Add at least three test cases, including an edge/failure case.
- Record one limitation and one alternative approach.
- Do not add a framework unless you can explain what complexity it removes.

## Questions to answer in your own words
- [ ] What is a trace vs a log?
- [ ] Which span was slow?
- [ ] How can we debug without logging private prompts?

## Documentation and portfolio
Annotated trace example and operational dashboard.

Suggested resources:
- OpenTelemetry concepts; provider tracing documentation.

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
