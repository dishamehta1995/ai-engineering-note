# Step 5: Softmax and Temperature

In the previous step, we learned about logits.

Logits are **unbounded numbers**. They can be positive, negative, very large, very small, or zero. They are raw scores, **not probabilities**.

Now, how do we convert these scores into probabilities?

This is where **Softmax** comes in.

## What is Softmax?

Softmax is a mathematical function that converts raw scores (logits) into probabilities.

It ensures that:
- Every output probability is positive.
- All probabilities add up to 1.
- A higher logit gets a higher probability when the same temperature is used.

## How does Softmax work?

Softmax performs two operations:

1. **Exponentiation:** It applies the exponential function to each logit. This makes every value positive.
2. **Normalization:** It divides each exponentiated value by the sum of all exponentiated values.

This ensures that all probabilities add up to 1.

The formula is:

```text
P(token i) = exp(logit i) / sum(exp(all logits))
```

In simple words:

```text
Logits (raw scores)
       ↓
Exponentiation
       ↓
All values become positive
       ↓
Normalization
(divide each value by their total)
       ↓
Probabilities
       ↓
All probabilities add up to 1
```

## What is Temperature?

Temperature controls how spread out or concentrated the probabilities are.

It is applied to the logits **before Softmax**. The model divides each logit by the temperature value, then applies Softmax.

```text
Logits
  ↓
Divide by temperature
  ↓
Softmax
  ↓
Probabilities
```

### What happens when temperature changes?

**1. High temperature (e.g. 2.0)**

- Probabilities become more spread out.
- The distribution becomes flatter.
- Lower-scoring tokens get a better chance of being selected.
- When the model samples from these probabilities, the output can become more varied and creative.

**2. Low temperature (e.g. 0.7)**

- Probabilities become more concentrated around the highest-scoring tokens.
- The distribution becomes sharper.
- Higher-scoring tokens become more likely to be selected.
- When sampling, the output tends to be more predictable.

**3. Temperature = 1**

- The original logits are passed to Softmax without temperature scaling.
- This gives the standard Softmax distribution.

![Illustration of how temperature changes the probability distribution](./images/softmax-temperature.svg)

### Remember

- Higher temperature → flatter distribution → more varied sampling.
- Lower temperature → sharper distribution → more predictable sampling.
- Temperature does **not** change the ranking of tokens when the temperature is positive. It changes how concentrated the probabilities are.
- A higher temperature does not guarantee a creative answer, and a lower temperature does not guarantee a correct answer.

## Why do we need Softmax?

Logits are raw scores, which are not probabilities.

Probabilities make it easier to compare possible next tokens and provide a distribution the model can sample from when generating text.

Softmax converts the model's raw scores into that probability distribution.

## Summary

### 1. What is Softmax?

Softmax is a mathematical function that converts raw scores (logits) into probabilities.

### 2. How does it work?

It exponentiates each logit, then normalizes the values by dividing each one by their total.

This ensures:
- All outputs are positive.
- All probabilities add up to 1.

### 3. Why do we need it?

Probabilities let the model compare and rank possible next tokens and select one during text generation.

### 4. What is Temperature?

Temperature controls how spread out or concentrated the probability distribution is. It is applied to logits before Softmax.

- **High temperature:** More spread out, more varied sampling.
- **Low temperature:** More concentrated, more predictable sampling.

## Questions to check my understanding

1. What is Softmax?
2. Why do we apply Softmax to logits?
3. How does Softmax convert logits into probabilities?
4. What is temperature, and when is it applied?
5. What happens when temperature is high?
6. What happens when temperature is low?
7. Does temperature change the ranking of tokens?

## Next step

I now understand how logits are converted into probabilities using Softmax and how temperature controls the probability distribution.

Next, I want to understand how the model actually selects the next token using these probabilities.
