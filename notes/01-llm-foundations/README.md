# LLM Foundations

These are my notes from learning the basics of NLP and how an LLM processes text. I am keeping each concept in a separate file so I can add to it as I learn.

## Background

- [What is NLP?](nlp.md)
- [What is an LLM?](what-is-an-llm.md)
- [How does an LLM work?](how-llms-work.md)

## Steps inside the LLM

1. [Step 1: Tokenization](step-1-tokenization.md)
2. [Step 2: Embeddings](step-2-embeddings.md)
3. [Step 3: Self-Attention](step-3-self-attention.md)
4. [Step 4: Logits](step-4-logits.md)
5. [Step 5: Softmax and Temperature](step-5-softmax-and-temperature.md)
6. [Step 6: Sampling](step-6-sampling.md)
7. [Step 7: Detokenization](step-7-detokenization.md)

I will add the next steps here as I learn them.

## Learning flow

```text
Text input
   ↓
Step 1: Tokenization
   ↓
Token IDs
   ↓
Step 2: Embeddings
   ↓
Step 3: Self-Attention
   ↓
More steps inside the model
   ↓
Generated response
```

This is a simplified view. I will add the missing steps as I learn more about transformer internals and inference.
