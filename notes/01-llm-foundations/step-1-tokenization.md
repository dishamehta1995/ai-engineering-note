# Step 1: Tokenization

Before an LLM can work with the text we type, the text needs to be broken into smaller pieces. This process is called **tokenization**.

## What is a token?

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

## Quick recap

| Concept | My understanding |
|---|---|
| Token | A small piece of text processed by the model |
| Token ID | A number assigned to a token by the tokenizer |
| Tokenization | Breaking text into tokens and converting them into IDs |
| Subword tokenization | Breaking a word into smaller pieces |

## Questions to check my understanding

1. Is one token always equal to one word?
2. What is the difference between a token and a token ID?
3. Why do we convert text into token IDs?
4. Why might two different models split the same word differently?

## Next step

Now that text has been converted into token IDs, how does the model turn those IDs into something it can work with mathematically?

Next: [Step 2: Embeddings](step-2-embeddings.md).
