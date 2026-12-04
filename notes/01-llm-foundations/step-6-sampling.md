# Step 6: Sampling (Next Token Selection)

In the previous step, we learned how Softmax converts logits into probabilities.

Now, the model has a probability distribution that tells it how likely each token is to be the next token.

But probabilities alone don't generate text. The model needs to **select one token**.

This is where **sampling** comes in.

## What is Sampling?

Sampling is the process of selecting the next token from the probability distribution produced by Softmax.

The selected token is represented as a **token ID** and added to the existing sequence.

## How does Sampling work?

There are different decoding strategies the model can use to select the next token.

### 1. Random Sampling

- The model randomly selects a token.
- Tokens with higher probabilities have a higher chance of being selected.
- A token with a lower probability can still be selected.

### 2. Greedy Decoding

- The model always selects the token with the highest probability.
- It is deterministic: given the same probability distribution, it selects the same token.
- This can make the output more predictable, but it can also make generation repetitive.

### 3. Top-k Sampling

- The model considers only the `k` tokens with the highest probabilities.
- It ignores all other tokens.
- It samples from the remaining tokens based on their probabilities.

For example, if k = 3, only the three most probable tokens are considered for selection.

## Visualizing the selection

Imagine Softmax produces these probabilities:

| Token | Probability |
|---|---:|
| "cat" | 50% |
| "dog" | 30% |
| "bird" | 15% |
| "car" | 5% |

- **Greedy:** Always selects "cat".
- **Random sampling:** Could select any of the four tokens, with probabilities determining the chances.
- **Top-k (k = 2):** Selects between "cat" and "dog", based on their relative probabilities.

These are illustrative probabilities.

## What happens after a token is selected?

Once the model selects the next token, it gets a **token ID**.

That token ID is appended to the existing sequence of token IDs.

For example:

```text
Previous sequence:
[I, love]

       ↓ Sampling selects "learning"

New sequence:
[I, love, learning]
```

The model now has a new sequence to continue generating from.

## The Autoregressive Loop

This is where everything we have learned so far comes together.

After selecting a token, the model repeats the prediction process to generate the next one.

```text
Existing token IDs
        ↓
     Embedding
        ↓
   Self-Attention
        ↓
      Logits
        ↓
      Softmax
        ↓
     Sampling
        ↓
  Select next token ID
        ↓
 Append to existing sequence
        ↓
     Repeat again
```

This is called **autoregressive generation**.

The model uses the tokens generated so far as context to predict the next token.

It continues this process until a stopping condition is reached.

In real implementations, models can reuse previously calculated information (called a KV cache) instead of recalculating everything from scratch. I'll explore that later.

## When does the model stop generating?

The model doesn't automatically know when a sentence is complete just because it sees a full stop.

There are a few ways generation can stop:

### 1. End-of-Sequence (EOS) token

Models are trained to recognize special tokens, including an end-of-sequence token.

When the model generates this special token, it signals that generation should stop.

The EOS token is a special token, not an ordinary punctuation character.

### 2. Maximum token limit

Generation can also stop when it reaches a configured maximum number of tokens.

For example, if the maximum generation limit is 100 tokens, the model stops once that limit is reached, even if the response is incomplete.

There can also be other configured stopping conditions, such as a specified stop sequence.

## Summary

### 1. What is Sampling?

Sampling is the process of selecting the next token from the probability distribution produced by Softmax.

### 2. How does it work?

It selects a token according to a decoding strategy, such as:

- **Greedy decoding:** Picks the token with the highest probability.
- **Random sampling:** Selects a token randomly, according to its probability.
- **Top-k sampling:** Samples only from the k highest-probability tokens.

### 3. Why do we need it?

Probabilities alone don't generate text.

Sampling commits to one token ID so that the autoregressive loop can continue.

### 4. What happens after sampling?

The selected token ID is added to the existing sequence. The model processes the updated sequence and predicts the next token again.

### 5. When does generation stop?

When the model generates an end-of-sequence (EOS) token or reaches a configured maximum token limit, among other possible stopping conditions.

## Questions to check my understanding

1. What is sampling?
2. What is the difference between random sampling and greedy decoding?
3. What is top-k sampling?
4. What happens after a token ID is selected?
5. What is autoregressive generation?
6. How does the model know when to stop generating?

## Next step

I now understand how the model selects one token from the probability distribution and repeats the process to generate a complete response.

Next, I want to understand the complete journey from a prompt to generated text, bringing all these steps together.
