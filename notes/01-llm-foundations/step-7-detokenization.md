# Step 7: Detokenization

In the previous step, the model selected the next token and added its token ID to the existing sequence.

But these are still just token IDs. How do we turn them back into readable text?

This is where **detokenization** comes in.

## What is Detokenization?

Detokenization is the process of converting a sequence of token IDs back into readable text.

You can think of it as the reverse of tokenization.

- **Tokenization:** Text → Token IDs
- **Detokenization:** Token IDs → Text

## How does it work?

The model has now generated a sequence containing:
- The original prompt's token IDs.
- The newly generated token IDs.

The tokenizer's decoder uses its vocabulary and decoding rules to convert these IDs back into token pieces and reconstruct readable text.

For example:

```text
Generated token IDs:
[101, 245, 892, 56]

        ↓
Tokenizer decoder
        ↓
Token pieces:
["I", " love", " learning", "!"]

        ↓
Reconstructed text:
"I love learning!"
```

These IDs and token pieces are illustrative, not from a specific tokenizer.

The decoder also handles details such as spaces, punctuation and subword tokens.

## The Complete LLM Text Generation Flow

Now let's connect everything we have learned so far.

```text
             USER PROMPT
                  ↓
          1. TOKENIZATION
          Text → Token IDs
                  ↓
           2. EMBEDDINGS
          Token IDs → Vectors
                  ↓
          3. SELF-ATTENTION
       Build context-aware representations
                  ↓
             4. LOGITS
       Generate raw vocabulary scores
                  ↓
             5. SOFTMAX
       Convert scores into probabilities
                  ↓
             6. SAMPLING
        Select the next token ID
                  ↓
          AUTOREGRESSIVE LOOP
       Append token ID and repeat
                  ↓
          7. DETOKENIZATION
         Token IDs → Readable text
                  ↓
            FINAL RESPONSE
```

The autoregressive loop repeats the prediction process until a stopping condition is reached, such as an EOS token or the maximum token limit.

## How should I think about an LLM?

An LLM does not think like a human.

A useful simplified way to understand it is:

**LLMs are pattern-learning systems trained on huge amounts of data to predict what token is likely to come next, based on the context.**

They learn statistical patterns and relationships in language during training.

When generating text, they repeatedly predict and select the next token until the response is complete.

## Summary

### 1. What is Detokenization?

Detokenization is the process of converting token IDs back into readable text.

### 2. How does it work?

The tokenizer's decoder uses its vocabulary and decoding rules to turn the sequence of token IDs into readable text.

### 3. Why do we need it?

Because the model generates token IDs, but users need readable text as the final output.

### 4. What have I learned?

The complete simplified text-generation journey:

1. Tokenization — Text to token IDs.
2. Embeddings — Token IDs to vectors.
3. Self-Attention — Build context-aware representations.
4. Logits — Generate raw scores for vocabulary tokens.
5. Softmax — Convert scores into probabilities.
6. Sampling — Select the next token ID.
7. Detokenization — Convert token IDs back into readable text.

## Questions to check my understanding

1. What is detokenization?
2. How is detokenization different from tokenization?
3. Why do we need a tokenizer decoder?
4. What happens to the generated token IDs?
5. Can you explain the complete LLM text-generation flow without looking at your notes?

## Final takeaway

An LLM generates text one token at a time.

It takes the input, converts it into token IDs, processes those tokens, predicts and selects new tokens, and finally converts the resulting token IDs back into readable text.

## Learning Resources

- [YouTube: Self-Attention and Transformer Explanation](https://www.youtube.com/watch?v=PaNPWuASOvM)
