# How does an LLM work?

An LLM (Large Language Model) generates text by predicting one token at a time.

Here is the complete simplified flow, from the moment we enter a prompt to the moment the model returns readable text.

## The complete LLM inference flow

![Complete LLM inference flow: tokenization, embeddings, transformer processing, logits, Softmax, sampling, autoregressive generation and detokenization](./images/llm-inference-flow.svg)

## Follow the flow step by step

### Before the model: turn text into token IDs

**1. Tokenization**

The input text is split into smaller pieces called tokens. Each token is mapped to a token ID using the tokenizer's vocabulary.

```text
"Hello there!"
      ↓
["Hello", " there", "!"]
      ↓
[15496, 612, 0]  (illustrative IDs)
```

### Inside the model: process the tokens and predict the next one

**2. Embeddings**

Each token ID is used to look up a vector (a list of numbers) in the model's embedding matrix. Positional information is also incorporated so the model can represent token order.

**3. Self-attention and transformer layers**

Self-attention allows tokens to gather information from other tokens in the context. Transformer layers process these representations and build context-aware representations.

**4. Logits**

For next-token prediction, the model uses the final representation at the last input position and maps it to a score for every token in the vocabulary.

These scores are called **logits**. They are raw, unnormalized and unbounded numbers — not probabilities.

**5. Softmax and temperature**

Softmax converts logits into probabilities that are positive and add up to 1.

Temperature is applied to the logits before Softmax:
- Higher temperature makes the distribution flatter and more spread out.
- Lower temperature makes it sharper and more concentrated.

**6. Sampling (next-token selection)**

A decoding strategy selects one next token from the probability distribution. Examples include:
- **Greedy decoding:** select the token with the highest probability.
- **Random sampling:** select a token randomly according to its probability.
- **Top-k sampling:** sample only from the k highest-probability tokens.

The selected token is a token ID. It is appended to the existing sequence.

### The autoregressive loop: repeat to generate more tokens

After a token is selected, the model uses the updated sequence to predict another token.

```text
Current token IDs
       ↓
Embeddings
       ↓
Transformer layers
       ↓
Logits
       ↓
Softmax
       ↓
Sampling
       ↓
Next token ID
       ↓
Append to the sequence
       ↺ Repeat
```

This repeated process is called **autoregressive generation**. The model generates one token at a time, using the prompt and previously generated tokens as context.

In practical implementations, a **KV cache** can store attention information from earlier tokens so the model does not need to recompute everything at every step. That is an optimization; the simplified conceptual loop remains the same.

### After generation: turn token IDs back into text

**7. Detokenization**

Once generation is complete, the tokenizer's decoder converts the sequence of token IDs into readable text. It uses the tokenizer's vocabulary and decoding rules to reconstruct token pieces, spaces and punctuation.

```text
Token IDs
   ↓
Tokenizer decoder
   ↓
Readable text
```

## When does generation stop?

Generation can stop when:
- The model generates a special end-of-sequence (EOS) token.
- A configured maximum number of new tokens is reached.
- A configured stop sequence or another application-level stopping condition is reached.

A full stop or other punctuation mark does not necessarily mean the model has finished. It can continue generating after punctuation.

## The seven steps at a glance

| Step | What happens? |
|---|---|
| 1. Tokenization | Input text becomes token IDs |
| 2. Embeddings | Token IDs are mapped to vectors, with positional information |
| 3. Self-attention | Tokens build context-aware representations |
| 4. Logits | The model produces raw scores for vocabulary tokens |
| 5. Softmax | Raw scores become probabilities; temperature shapes the distribution |
| 6. Sampling | A decoding strategy selects the next token ID |
| 7. Detokenization | Token IDs become readable text |

## How should I think about an LLM?

An LLM does not think like a human. A useful simplified way to understand it is:

**An LLM is a pattern-learning system trained on huge amounts of data to predict what token is likely to come next, based on the context.**

It learns statistical patterns and relationships in language during training. During inference, it uses those learned patterns to generate a response one token at a time.

## Related notes

- [Step 1: Tokenization](step-1-tokenization.md)
- [Step 2: Embeddings](step-2-embeddings.md)
- [Step 3: Self-Attention](step-3-self-attention.md)
- [Step 4: Logits](step-4-logits.md)
- [Step 5: Softmax and Temperature](step-5-softmax-and-temperature.md)
- [Step 6: Sampling](step-6-sampling.md)
- [Step 7: Detokenization](step-7-detokenization.md)

## Learning resource

- [YouTube: Self-Attention and Transformer Explanation](https://www.youtube.com/watch?v=PaNPWuASOvM)
