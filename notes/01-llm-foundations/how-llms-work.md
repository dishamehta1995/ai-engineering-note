# How does an LLM work?

I am starting with this simplified flow:

```text
User input
   |
   v
Step 1: Tokenization
   |
   v
Token IDs
   |
   v
Step 2: Embeddings
   |
   v
More steps inside the model
   |
   v
Generated response
```

Let's understand the first steps one by one:

- **Step 1 — Tokenization:** The input text is broken into smaller pieces called tokens. Each token is mapped to a token ID.
- **Step 2 — Embeddings:** Each token ID is used to look up a vector (a list of numbers) in the embedding matrix.

This is not the complete pipeline yet. I will add the steps inside the model as I learn about attention, transformer blocks and text generation.

## Related notes

- [Step 1: Tokenization](step-1-tokenization.md)
- [Step 2: Embeddings](step-2-embeddings.md)
