# Week 02: Transformer internals

**Phase:** Phase 1 — Foundations  
**Status:** In progress  
**Suggested effort:** 7–9 focused hours across flexible sessions

## Outcome
Build a conceptual mental model of transformer architecture and demonstrate how self-attention creates context-aware token representations.

## Learning objectives
- [x] Token embeddings
- [x] positional information
- [x] self-attention
- [x] query/key/value
- [ ] attention score calculation and scaling
- [ ] softmax and attention weights
- [ ] weighted sum of value vectors
- [ ] multi-head attention
- [ ] tensor dimensions and shapes through the attention flow
- [ ] feed-forward blocks
- [ ] residual connections, layer normalization and stacked transformer blocks

## Hands-on lab
**Deliverable:** Attention Playground

Create a small visual experiment showing how a short sequence attends to other tokens and produces context-aware representations. Focus on information flow and tensor shapes; do not train a large model or connect to an external LLM.

### Planned implementation scope
1. Represent a short input sequence with small illustrative token embeddings and positional information.
2. Calculate query, key and value vectors using small illustrative weight matrices.
3. Calculate attention scores, apply scaling and softmax, and display the resulting attention weights.
4. Calculate the weighted sum of value vectors and show the resulting context-aware representations.
5. Display the relevant tensor dimensions at each stage.

Use clearly labelled toy values for the experiment; do not present them as pretrained model weights or embeddings.

### Engineering expectations
- Start with a small working baseline.
- Inspect inputs, outputs and intermediate state.
- Add at least three test cases, including an edge/failure case.
- Record one limitation and one alternative approach.
- Do not add a framework unless you can explain what complexity it removes.

## Questions to answer in your own words
- [ ] What problem does attention solve?
- [ ] What are Q, K and V?
- [ ] How are attention scores converted into weights?
- [ ] How does the weighted sum of values produce a context-aware representation?
- [ ] What problem does multi-head attention address?
- [ ] What does a transformer block do?

## Documentation and portfolio
Create a transformer-block diagram and plain-language explanation. Document the Attention Playground's calculations, tensor shapes, assumptions and limitations.

Suggested resources:
- 3Blue1Brown transformer videos
- Attention Is All You Need paper.

## Weekly progress tracker
- [ ] Learning objectives reviewed
- [ ] Concepts studied and explained in my own words
- [ ] Hands-on lab implemented
- [ ] Tests / experiments run
- [ ] Trade-offs and limitations documented
- [ ] Weekly revision completed
- [ ] Learning note committed to the repository
- [ ] Public write-up considered (only if there is a useful insight)

## Current progress notes
The user has reported completing token embeddings, positional information, self-attention and Query/Key/Value. The Attention Playground has been scoped but implementation has not started.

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
