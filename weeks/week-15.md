# Week 15: Security, cost and performance

**Phase:** Phase 4 — Production AI Engineering  
**Status:** Not started  
**Suggested effort:** 7–9 focused hours across flexible sessions

## Outcome
Identify operational risks and optimise with measurable evidence.

## Learning objectives
- [ ] Prompt injection
- [ ] untrusted retrieved content
- [ ] secrets
- [ ] access control
- [ ] data retention
- [ ] rate limits
- [ ] caching
- [ ] batching
- [ ] token budgets and latency/cost trade-offs.

## Hands-on lab
**Deliverable:** Threat model and optimisation report

Threat-model the RAG/agent application. Add allow-lists and input boundaries; measure baseline latency/cost, then try one optimisation and compare.

### Engineering expectations
- Start with a small working baseline.
- Inspect inputs, outputs and intermediate state.
- Add at least three test cases, including an edge/failure case.
- Record one limitation and one alternative approach.
- Do not add a framework unless you can explain what complexity it removes.

## Questions to answer in your own words
- [ ] Can retrieved text issue instructions?
- [ ] Where are secrets stored?
- [ ] What is the unit cost per task?
- [ ] What can be cached safely?

## Documentation and portfolio
Threat model, cost model, before/after measurements and residual risks.

Suggested resources:
- OWASP Top 10 for LLM Applications; current provider security and pricing docs.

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
