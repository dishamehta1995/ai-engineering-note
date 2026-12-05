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

Each piece is a token. Notice that some tokens include a leading space. Tokenization is not simply splitting text wherever there is a space.

This split is illustrative; the actual tokens depend on the tokenizer being used.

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


## Tokenization is not limited to the user's visible message

When we interact with an LLM through an application, the model request can contain more than the text typed by the user.

Depending on the provider and API, the request may include:

- **System or developer instructions:** guidance about the assistant's behaviour and constraints.
- **Conversation roles and messages:** messages from the user, assistant and sometimes tools.
- **Tool definitions:** descriptions and schemas for tools the model is allowed to call.
- **Control and special tokens:** markers used to represent message boundaries, roles, channels, tool handoffs or end-of-turn signals.

These elements contribute to the model's input representation and may consume context-window capacity. The exact representation depends on the model and provider. Some APIs accept structured message objects and serialize them internally; some model formats use dedicated special tokens or other metadata markers. Not every field is necessarily exposed as ordinary visible text.

A useful mental model is:

```text
System / developer instructions
          +
Conversation messages (roles + content)
          +
Tool definitions / other request metadata
          |
          v
Provider-specific request serialization
          |
          v
Model input representation
          |
          v
Tokenization / token accounting
```

**Important:** Counting only the text visible in the chat box may underestimate the total input token usage. Hidden instructions, message framing, tool schemas and other metadata can also contribute. The exact count should be checked using the relevant model/provider tokenizer or usage reporting.

## What makes up a tokenizer configuration?

A tokenizer is more than a vocabulary list. Its configuration generally includes or references:

1. **Vocabulary:** the available tokens and their corresponding IDs.
2. **Tokenization algorithm and merge/ranking rules:** how text is split into tokens.
3. **Special tokens:** markers such as beginning-of-sequence, end-of-sequence, padding, unknown-token or message-boundary tokens, depending on the model.
4. **Normalization and preprocessing:** how input text is prepared before tokenization.
5. **Decoding rules and configuration:** how token IDs are converted back into text.

The tokenizer applies its vocabulary and rules to convert text into a sequence of token IDs.

### Do all models use the same tokenizer?

No. Different models may use different tokenizer implementations, vocabularies, special tokens and preprocessing rules. Some models share a tokenizer family or vocabulary, and many tokenizers have similarities, but their outputs are not guaranteed to match.

The same input can therefore produce different token pieces, token IDs and token counts across models.

**Engineering takeaway:** Never assume a token count from one tokenizer is an exact count for another model. Use the tokenizer associated with the target model where possible, and use provider-reported usage for authoritative request accounting.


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

## Summary: What, Why and How?

**1. What is tokenization?**

Tokenization is the preprocessing step that breaks input text into smaller pieces called tokens and maps those tokens to numerical IDs.

**2. Why do we need it?**

Neural networks work with numbers rather than raw text. Tokenization converts human-readable text into token IDs that the model can use as input.

**3. How does it work?**

A tokenizer splits the input into tokens using its vocabulary and tokenization rules, then maps each token to its corresponding ID. The result is a sequence of token IDs.

## Next step

We have converted our input text into token IDs. But these IDs are just identifiers. How does the model turn them into numerical representations it can work with?

Next: [Step 2: Embeddings](step-2-embeddings.md).
