# How does an LLM work?

I am starting with this simplified flow:

```text
User input
   |
   v
Tokenization
   |
   v
Token IDs
   |
   v
Embeddings
   |
   v
More steps inside the model
   |
   v
Generated response
```

Let's understand the first steps one by one:

- **Tokenization:** The input text is broken into smaller pieces called tokens.
- **Token IDs:** Each token is represented by a number from the tokenizer's vocabulary.
- **Embeddings:** Each token ID is used to look up a vector (a list of numbers).

This is not the complete pipeline yet. I will add the steps inside the model as I learn about attention, transformer blocks and text generation.

## Related notes

- [Tokens](tokens.md)
- [Tokenization](tokenization.md)
- [Embeddings](embeddings.md)
