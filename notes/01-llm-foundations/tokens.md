# What are tokens?

A token is a small piece of text that a model works with.

A token can be:
- A complete word
- Part of a word
- A punctuation mark
- Sometimes a space or another small piece of text

So, one token is not always equal to one word.

## What is a token ID?

Each token in a tokenizer's vocabulary has a number assigned to it. This number is called a **token ID**.

For example, imagine the tokenizer converts a sentence into these IDs:

```text
"Hello world"
      |
      v
[15496, 1917]
```

These numbers are just an example. The actual IDs depend on which tokenizer is being used.

Computers and neural networks work with numbers, so the text is first converted into token IDs.

## One important thing to remember

Every model does not necessarily use the same tokenizer or vocabulary. So the same sentence can have different token IDs or even a different number of tokens in different models.

## Related note

- [Tokenization: how text is split into tokens](tokenization.md)
