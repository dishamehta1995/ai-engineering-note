# Week 11: Memory and context engineering

**Phase:** Phase 3 — Agent Engineering  
**Status:** Not started  
**Suggested effort:** 7–9 focused hours across flexible sessions

## Outcome
Understand what information should persist and what should enter model context.

## Learning objectives
- [ ] Conversation history
- [ ] working/long-term memory
- [ ] summaries
- [ ] retrieval memory
- [ ] context selection
- [ ] compaction
- [ ] stale information and privacy.

## Hands-on lab
**Deliverable:** Inspectable memory experiment

Build a toy assistant that stores selected facts with source and timestamp, retrieves them selectively, and lets a user inspect/delete them. Compare full-history prompting with selected context.

### Engineering expectations
- Start with a small working baseline.
- Inspect inputs, outputs and intermediate state.
- Add at least three test cases, including an edge/failure case.
- Record one limitation and one alternative approach.
- Do not add a framework unless you can explain what complexity it removes.

## Questions to answer in your own words
- [ ] Is conversation history the same as memory?
- [ ] What should never be stored?
- [ ] How can memory become stale or wrong?

## Documentation and portfolio
Memory schema, lifecycle diagram and privacy considerations.

Suggested resources:
- Technical articles on context engineering
- provider context-window docs.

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
