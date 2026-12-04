# Step 4: Logits

The goal of an LLM is to predict what token should come next.

In the previous step, self-attention helped the model build context-aware representations for the tokens in the sequence.

Now, the model needs to use that information to predict the next token. This is where **logits** come in.

## What are logits?

Logits are the **raw, unnormalized scores** the model assigns to every possible token in its vocabulary when predicting the next token.

Remember:
- A token can be a complete word, part of a word, punctuation, etc.
- Logits are scores, not probabilities.
- A higher logit means the model gives that token a higher score at this stage.

## How are logits calculated?

For next-token prediction, the model takes the context-aware representation of the **last token** in the sequence and passes it through a learned linear layer, often called the **prediction head** or **language modelling head**.

That layer performs a matrix multiplication and typically adds a bias.

![Logits calculation flow](./images/logits-flow.svg)

The simplified calculation is:

```text
[Context vector of last token]
              ×
       [Weight matrix]
              +
           [Bias]
              ↓
           [Logits]
```

In mathematical notation:

```text
logits = context_vector × weight_matrix + bias
```

The weight matrix is learned during training. It maps the model's internal representation to a score for every token in the vocabulary.

### What does the output look like?

Imagine the vocabulary contains these five tokens:

| Possible next token | Logit (raw score) |
|---|---:|
| "cat" | 2.8 |
| "dog" | 4.1 |
| "car" | 0.5 |
| "the" | 1.2 |
| "." | -0.7 |

These numbers are just an example.

The model has now produced one score for each possible token. In this example, "dog" has the highest logit.

**Important:** Logits are unbounded numbers. They can be positive, negative, very large, very small, or zero. They are not probabilities, have no fixed range, and do not have to add up to 1.

## Why do we need logits?

The model works with internal numerical representations, but eventually it needs to make a prediction using actual vocabulary tokens.

Logits connect these two things:

- **Context vector:** What the model has understood from the sequence so far.
- **Logits:** How strongly the model scores each possible next token.

Think of logits as a scoring stage: every possible next token gets a score.

## What happens next?

The logits are passed through **Softmax**, which converts the raw scores into probabilities that add up to 1.

The model can then use these probabilities to select the next token. The selection method can vary depending on the decoding strategy.

```text
Context vector
      ↓
Linear layer
      ↓
Logits (raw scores)
      ↓
Softmax
      ↓
Probabilities
      ↓
Next-token selection
```

I'll explore Softmax and token selection in the next step.

## Summary

### 1. What are logits?

Logits are the **raw, unnormalized scores** the model assigns to every token in its vocabulary to predict the next one.

### 2. How do logits work?

The context vector produced by self-attention is passed through a learned linear layer (the prediction head).

This is essentially a matrix multiplication, followed by adding a bias:

```text
[Context vector] × [Weight matrix] + [Bias] = [Logits]
```

The output is one score for every token in the vocabulary.

### 3. Why do we need logits?

Logits act as a **bridge between the model's hidden representation and its vocabulary**.

They let the model "vote" on every possible next token by assigning each one a score.

**Remember:** Logits are scores, not probabilities. Softmax converts them into probabilities in the next step.

## Questions to check my understanding

1. What are logits?
2. How does the context vector get converted into logits?
3. Why do we need logits in next-token prediction?
4. Are logits probabilities? Why or why not?
5. What happens after logits are generated?

## Next step

I now understand how the model converts its internal context representation into raw scores for every possible next token.

Next, I want to understand how **Softmax converts logits into probabilities** and how the model selects the next token.
