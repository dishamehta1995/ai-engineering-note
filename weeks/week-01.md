# Week 01: LLM foundations

**Phase:** Phase 1 — Foundations  
**Status:** In progress  
**Suggested effort:** 7–9 focused hours across flexible sessions

## Outcome
Explain what happens between entering a prompt and receiving generated text.

## Learning objectives
- [x] Tokens
- [x] Tokenisation
- [x] Next-token prediction
- [ ] Context windows
- [ ] Inference
- [x] Logits and sampling

## Learning notes
Notes are documented in the [LLM Foundations knowledge base](../notes/01-llm-foundations/).

Completed concepts:
- Tokens and tokenisation
- Next-token prediction
- Logits and sampling

Still to learn:
- Context windows
- Inference

## Hands-on lab

**Deliverable:** [Tokenisation Playground](../projects/tokenization-playground/)

- [x] Build a browser-based JavaScript application where users enter text and inspect token counts using real tokenizers.
- [x] Compare tokenization across multiple model tokenizers.
- [x] Inspect token pieces, IDs and token counts.
- [ ] Extend the experiment to explore context-window limits.

**Learning note:** Token counts are useful for estimating how much text a model input contains, but they do not by themselves explain semantic meaning, model quality, exact provider billing, or whether a request will fit a particular model's context window. Chat-template and provider serialization details can also affect the final request token count.

### Engineering expectations
- Start with a small working baseline.
- Inspect inputs, outputs and intermediate state.
- Add at least three test cases, including an edge/failure case.
- Record one limitation and one alternative approach.
- Do not add a framework unless you can explain what complexity it removes.

## Questions to answer in your own words
- [x] Can I explain tokenisation vs characters?
- [x] Why is text tokenised?
- [x] What does next-token prediction mean?
- [ ] What is a context window?
- [ ] What changes during inference?

## Documentation and portfolio
- [x] Learning notes started and maintained in the LLM Foundations notes.
- [x] Tokenisation Playground implemented.
- [ ] Document the context-window experiment and complete the remaining inference concepts.

Suggested resources:
- 3Blue1Brown neural network/transformer intuition
- Karpathy Zero to Hero
- Tokenizer documentation.

## Weekly progress tracker
- [ ] Learning objectives reviewed
- [ ] Concepts studied and explained in my own words
- [x] Hands-on lab implemented
- [ ] Tests / experiments run and documented
- [ ] Trade-offs and limitations documented
- [ ] Weekly revision completed
- [x] Learning notes committed to the repository
- [ ] Public write-up considered (only if there is a useful insight)

## Weekly review

**What can I now explain without notes?**

Tokens, tokenisation, next-token prediction, logits and sampling.

**What did I build and observe?**

Built a browser-based Tokenisation Playground to compare real tokenizers and inspect token counts, token pieces and token IDs. The app supports raw text and chat-template modes for the included tokenizers.

**What alternatives did I consider, and why did I choose this approach?**

The playground runs tokenization in the browser and does not require model inference, API keys or a backend. Its README documents tokenizer-specific behaviour and limitations, including the illustrative GPT-4o chat-template approximation.

**What remains unclear?**

Context windows and the broader inference process still need to be completed and documented.

**Next week's prerequisite / carry-over:**

Finish context windows and inference, then continue to Transformer internals.

---
[Programme overview](../ROADMAP.md) · [Progress dashboard](../dashboard/)
