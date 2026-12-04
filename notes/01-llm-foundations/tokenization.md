# What is tokenization?

Tokenization is the process of breaking text into tokens and mapping those tokens to token IDs.

## How does tokenization work?

1. We give the tokenizer some text.
2. The tokenizer breaks the text into tokens.
3. It checks its vocabulary and maps each token to its token ID.
4. We get a sequence of numbers.

## What if a word is not in the vocabulary?

A tokenizer does not need to have every possible word as one entry in its vocabulary.

It can break an uncommon or long word into smaller pieces. This is called **subword tokenization**.

For example, imagine the word cryptocurrency is not available as one token. A tokenizer might split it into:

```text
cryptocurrency
      |
      v
crypto + currency
      |
      v
 token 1 + token 2
```

This is only an example. Different tokenizers can split the same word differently.

## Why do we need tokenization?

The model cannot directly process the raw text we type. Tokenization converts that text into token IDs, which the model can then convert into vectors.

Think of tokenization as the first step that converts our text into a format the model can work with.

## One important thing to remember

Every model does not necessarily use the same tokenizer or vocabulary. So the same sentence can have different token IDs or even a different number of tokens in different models.

## Related note

- [What are tokens?](tokens.md)
