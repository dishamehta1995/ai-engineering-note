# Learning Playbook

This document describes **how I learn**, not another curriculum. The detailed [16-week roadmap](ROADMAP.md) remains the single source of truth for what to study and when. The [weekly plans](weeks/) turn that roadmap into practical work.

## My north star

Become an engineer who understands AI systems deeply enough to explain, design, build, evaluate and operate them — not someone who only wires APIs together.

I want to independently reason about:
- How LLMs work, including tokenisation, inference and token generation
- Embeddings, vector search and their limitations
- RAG architectures and retrieval trade-offs
- Agentic systems, tools, planning and orchestration
- Context engineering and memory
- Evaluation, observability and reliability
- Model selection, cost, latency, privacy and security

**Professional identity:** Software Engineer | AI Engineering | Frontend & Platform Architecture.

## The learning loop

One connected loop: **Learn → Document → Build → Publish → Revisit.**

1. **Learn:** Understand concepts, read primary material and study architectures.
2. **Document:** Explain the idea in my own words; keep structured notes and diagrams.
3. **Build:** Implement a small experiment to test the concept.
4. **Publish:** Turn useful learning into a portfolio note/project and, when worthwhile, a LinkedIn post.
5. **Revisit:** Review notes, test recall, identify gaps and deepen understanding.

These are interconnected activities, not five separate projects to do every day.

## Daily learning routine

Flexible around work. Typical learning availability is 1–2 hours; a shorter session is still useful.

### During learning
1. Read/watch one focused topic. Keep a short list of questions.
2. Close the source and explain the concept in my own words. Do not copy definitions.
3. Take a short break.
4. Return and document the explanation, an example, a diagram or a small experiment.
5. If useful, record what I still do not understand.

### End-of-day reflection
Answer one question in a simple sentence:

**What did I learn today?**

Write the clearest thing I can now explain. If the honest answer is "I am still confused about X", write that — it gives the next session a starting point.

### A realistic session can be
- 35–45 minutes learning and questioning
- 10 minutes away from the screen
- 30–45 minutes recall, notes, diagram or code experiment
- 5 minutes writing the end-of-day learning statement

Adjust the blocks to the topic and workload. Do not turn the schedule into a streak or a source of guilt.

## Weekly review and publishing

Once a week:
- Revisit the week's notes without immediately rereading the source.
- Explain the main concepts from memory; mark gaps and misconceptions.
- Run or improve the practical experiment.
- Write a short weekly reflection: what became clear, what remains unclear, and what trade-off surprised me.
- Consider one LinkedIn post based on a genuine insight or experiment.

**Publishing rule:** One useful post is a good starting cadence, not a quota. Publish only when I have something specific to teach or show. Do not optimise for likes.

## Priorities

| Track | What it means | Priority |
|---|---|---|
| AI engineering | Structured learning and conceptual understanding | Highest |
| Hands-on engineering | Small experiments and independent projects | High |
| Knowledge management | Notes, revision and portfolio journal | Medium |
| Personal brand | LinkedIn and portfolio visibility | Medium |

If time is limited, protect learning first, then a small experiment. Notes should support understanding rather than become a second full-time job. Branding comes from the work; it should not displace the work.

## Portfolio: a learning laboratory

The portfolio should demonstrate both technical understanding and engineering judgement.

### 1. Engineering journal
Technical notes, explanations, diagrams, experiments and reflections. Example topics:
- Understanding LLM token generation
- Embeddings explained visually
- RAG architecture and retrieval strategies
- Understanding agentic workflows

### 2. Projects
Working implementations with a clear explanation of:
- Problem statement and non-goals
- Architecture and data flow
- Technology choices and why
- Alternatives considered
- Trade-offs, limitations and failure modes
- Evaluation results and what I learned

### 3. Professional experience
Present Microsoft and Target experience, engineering impact, platform work and AI-related experience only to the extent that disclosure is permitted. Never publish employer-confidential code, prompts, data, architecture, incidents or unreleased plans.

## LinkedIn: share the learning, not just the outcome

| What I learn | A possible post |
|---|---|
| Tokens | How tokenisation actually works |
| Embeddings | An experiment comparing semantic similarity |
| RAG | Building a RAG application over my own notes |
| Agents | What makes an agent different from a workflow |
| Evaluation | Why an agent working once does not mean it is reliable |

A good post can include the question, the mental model, a small experiment, what surprised me and a limitation. Link to the deeper note or project when appropriate.

## Project strategy

Build small experiments first, then combine related work into a few coherent portfolio projects.

| Concept | Small practical project |
|---|---|
| Tokens | Tokenisation visualiser |
| LLM inference | Compare outputs across models and parameters |
| Embeddings | Semantic similarity explorer |
| Vector search | Search personal engineering notes |
| RAG | Personal technical knowledge chatbot |
| Tool calling | Assistant that invokes controlled tools |
| Agents | Research assistant with bounded tool access |
| Evaluation | Test suite for RAG/agent responses |
| Observability | Trace and analyse AI execution |

The 16-week roadmap groups these into three larger outcomes: LLM Lab, Personal Knowledge Assistant and Reliable Agent System. Avoid creating a separate production app for every concept.

## A possible future project: learning companion

Once this learning routine is stable and I understand the workflow through using it manually, I can explore building a tool or agent that helps others follow it.

Possible capabilities to investigate:
- Capture a daily learning statement
- Organise notes by topic and roadmap week
- Turn notes into revision prompts or flashcards
- Surface topics that have not been revisited
- Help draft a weekly learning summary
- Track experiments and link them to portfolio entries

This is a **future project idea, not a Week 1 requirement**. First learn consistently and discover which parts are genuinely repetitive. Then decide whether simple automation, a script, or an agent is appropriate. Do not add AI just because the tool is about learning.

## The 30-day orientation

The first month is an introduction to the foundations and a chance to establish the learning habit:

- **Week 1:** LLM foundations — tokens, tokenisation, next-token prediction, transformers/attention, context windows and sampling. Experiment: tokenisation and context-window explorer.
- **Week 2:** Continue foundations and model interaction — model APIs/providers, prompts and structured outputs; introduce embeddings and semantic similarity as preparation for the later retrieval module.
- **Week 3:** Preview RAG — ingestion, chunking, retrieval, reranking and evaluation. Keep the implementation small; the detailed RAG module comes later in the 16-week roadmap.
- **Week 4:** Preview agent fundamentals — tool calling, loops, planning and memory. Build a bounded toy experiment; deeper orchestration and reliability come later.

This is an orientation, **not a second schedule**. It deliberately previews topics that the 16-week curriculum explores in greater depth. If the weekly plan and this overview differ in sequencing or scope, follow the [16-week roadmap](ROADMAP.md) and the relevant week file.

## Principles I want to keep

1. Understand before implementing. Do not copy an architecture just because a tutorial uses it.
2. Explore alternatives. Know what each approach gains and gives up.
3. Build small. One concept, one experiment. Not every exercise needs to become a production application.
4. Document decisions. Explain why I chose an approach, not just what I built.
5. Revise. Revisit concepts instead of endlessly consuming new material.
6. Measure progress by independent reasoning, not GitHub commits or LinkedIn likes.

---

**Reminder:** The goal is not to finish a checklist as fast as possible. The goal is to become someone who can reason about AI systems clearly and make informed engineering decisions.

[Back to the 16-week roadmap](ROADMAP.md) · [Open Week 1](weeks/week-01.md) · [Progress dashboard](dashboard/)
