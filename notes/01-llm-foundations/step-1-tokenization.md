# Step 1: Tokenization

Before an LLM can process the text we type, the text needs to be converted into a format the model can work with.

This process is called **tokenization**.

We'll use the same sentence throughout these notes so we can follow how the model processes it:

> "The animal didn't cross the street because it was tired."

## What is a token?

A token is a small piece of text that a tokenizer produces from the input.

A token can be:
- A complete word
- Part of a word
- A punctuation mark
- A space or another piece of text

**One token is not always equal to one word.**

For example, a tokenizer might split our sentence into:

```text
["The", " animal", " didn", "'t", " cross",
 " the", " street", " because", " it", " was", " tired", "."]
```

Each piece is a token. This split is illustrative; the actual tokens depend on the tokenizer being used.

## What is a tokenizer?

A tokenizer is the component responsible for converting text into tokens and mapping those tokens to numerical IDs.

It uses a vocabulary containing the tokens it knows about.

Think of the tokenizer as a translator:

**Human-readable text → Tokens → Numerical IDs**

## What is a token ID?

Every token in a tokenizer's vocabulary is assigned a numerical identifier called a **token ID**.

For example:

```text
Input:
"The animal didn't cross the street because it was tired."

                 ↓

Tokens:
["The", " animal", " didn", "'t", " cross",
 " the", " street", " because", " it", " was", " tired", "."]

                 ↓

Token IDs:
[101, 245, 892, 56, 312, 45, 678, 901, 42, 87, 543, 12]
```

These IDs are illustrative, not actual IDs from a particular tokenizer.

A token ID is simply an identifier assigned to a token. For example, token ID 100 is not more meaningful than token ID 101. The numerical difference does not tell us whether the corresponding tokens are related.

## How does tokenization work?

1. We provide text to the tokenizer.
2. The tokenizer splits the text into tokens according to its vocabulary and rules.
3. Each token is mapped to its corresponding token ID.
4. The result is a sequence of token IDs.

### Visualising the process

```mermaid
flowchart TD
    A["Input text<br/>The animal didn't cross the street because it was tired."] --> B["Tokenizer"]
    B --> C["Tokens<br/>The | animal | didn | 't | cross | ..."]
    C --> D["Token ID mapping"]
    D --> E["Sequence of token IDs<br/>101, 245, 892, 56, ..."]
    E --> F["Next: embedding lookup"]
```

The output of tokenization is a sequence of numbers that can be passed to the model's embedding layer.

## What happens when a word is not in the vocabulary?

A tokenizer does not need to store every possible word as a single token.

Instead, it can break an uncommon or long word into smaller pieces. This is called **subword tokenization**.

For example, imagine the word `cryptocurrency` is split into:

```text
cryptocurrency
       |
       v
 crypto + currency
       |       |
       v       v
    Token 1  Token 2
```

This is only an illustration. The actual split depends on the tokenizer.

This approach allows tokenizers to handle words that are not available as complete vocabulary entries.

## Why do we need tokenization?

Neural networks operate on numerical representations, not directly on the raw text we type.

Tokenization converts our text into token IDs so the model can process it further.

But remember:

**Token IDs are only identifiers. They do not represent the meaning of a token by themselves.**

That's why we need the next step: embeddings.

## Does every model use the same tokenizer?

No. Different models can use different tokenizers and vocabularies.

This means the same sentence can produce:
- Different tokens
- Different token IDs
- Different numbers of tokens

This also matters because LLMs have a context window, which limits how many tokens they can process in a single input sequence. We'll explore context windows separately.

## Quick recap

| Concept | My understanding |
|---|---|
| Token | A small piece of text produced by a tokenizer |
| Tokenizer | Converts text into tokens and token IDs |
| Token ID | Numerical identifier assigned to a token |
| Tokenization | Converting text into a sequence of token IDs |
| Subword tokenization | Breaking words into smaller pieces |

## Questions to check my understanding

1. Is one token always equal to one word?
2. What is the difference between a token and a token ID?
3. What does a tokenizer do?
4. Why do neural networks need numerical representations?
5. Why might two different models tokenize the same sentence differently?
6. What is subword tokenization?

## Next step

Now we have converted our input text into token IDs.

But these IDs are just numerical identifiers. How does the model turn them into numerical representations that it can work with?

Next: [Step 2: Embeddings](step-2-embeddings.md).
