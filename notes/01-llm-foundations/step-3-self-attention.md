# Step 3: Self-Attention

In the previous step, we converted our token IDs into embedding vectors and incorporated positional information.

Let's continue with the same sentence:

> "The animal didn't cross the street because it was tired."

At this point, each token has an input representation. But how does the model use the other tokens in the sentence to understand each token in context?

This is where **self-attention** comes in.

## What is self-attention?

Self-attention is a mechanism that allows each token to gather information from other tokens in the same sequence.

Each token calculates how much attention to pay to the other tokens, then uses those attention weights to combine information from them.

For example, consider the word **"it"** in our sentence:

> "The animal didn't cross the street because it was tired."

To understand "it" in context, the model can use information from the words that came before it — such as "animal". Self-attention helps the model build these contextual representations. It does not use a fixed grammar rule saying that "it" must refer to "animal"; relationships are learned from data.

## Where does self-attention fit?

Self-attention is part of a Transformer block. It is not the entire Transformer block.

A typical decoder-only Transformer block also contains a feed-forward network (MLP), residual connections and normalization. We'll study the complete block separately.

For now, let's focus on the attention mechanism.

## What happens inside self-attention?

![Self-attention overview: tokens become context-aware representations](./images/self-attention-overview.svg)

*Big picture: the model creates Query, Key and Value vectors, calculates attention weights, and uses them to build context-aware representations.*

### 1. Create Query, Key and Value vectors

For every token representation, the model creates three vectors using learned transformations:

- **Query (Q):** What information am I looking for?
- **Key (K):** What information do I contain that another token can match with?
- **Value (V):** What information can I provide if another token pays attention to me?

A helpful way to remember them:

- Query is the question a token is asking.
- Key helps other tokens decide whether this token is relevant to their question.
- Value is the information this token can contribute.

```mermaid
flowchart TD
    A["Input token representations"] --> B["Learned linear projections"]
    B --> Q["Query (Q)<br/>What am I looking for?"]
    B --> K["Key (K)<br/>How can I be matched?"]
    B --> V["Value (V)<br/>What information do I provide?"]
```

Each token gets its own Query, Key and Value vectors.

### 2. Compare Queries and Keys to calculate attention scores

A token compares its Query with the Key of every token in the sequence — including its own Key.

The comparison uses a **dot product**. It produces a score indicating how well a Query matches a Key. A higher score means a stronger match before normalization.

For a tiny numerical example:

```text
Query = [2, 3]
Key   = [4, 1]

Dot product:
(2 × 4) + (3 × 1)
= 8 + 3
= 11
```

So, the raw attention score is **11**.

For our sentence, in a **causal decoder-only LLM**, the Query for "it" is compared with the Keys for "The", "animal", "didn’t", "cross", "the", "street", "because" and "it" itself. It cannot attend to "was", "tired" or the full stop because those tokens come later:

```mermaid
flowchart TD
    Q["Query for 'it'"] --> C["Compare with every Key"]
    C --> K1["Key: The"]
    C --> K2["Key: animal"]
    C --> K3["Key: didn't"]
    C --> K4["Key: street"]
    K1 --> S["Raw attention scores"]
    K2 --> S
    K3 --> S
    K4 --> S
    K5 --> S
```

The scores are called **attention scores**. At this stage, they are raw scores — they are not yet attention weights.

### 3. Scale the scores and apply Softmax

Before applying Softmax, the model scales the scores by dividing them by the square root of the Key vector dimension (√dₖ).

Why scale them? Dot products can become large when vector dimensions are large. Scaling helps keep the scores in a range that makes Softmax behave more reliably during training.

Then the model applies **Softmax** to convert the scores into attention weights:

- Every weight is positive.
- All weights for one Query add up to 1.
- A higher weight means that token contributes more to the result for this Query.

For example, imagine Softmax produces these illustrative weights for the Query of "it":

```text
Token:    The   animal   street   tired
Weight:    5%     70%      5%      20%
```

These weights are only an illustration, not calculated values from our sentence.

**Attention scores → Softmax → Attention weights**

![Illustrative attention heatmap](./images/attention-heatmap.svg)

*Read across a row to see where one token's Query places its attention. Darker cells represent higher weights. The values are illustrative.*

### 4. Use attention weights to combine Value vectors

Now that the model has attention weights, it uses them to combine the Value vectors.

Each Value vector is multiplied by its corresponding attention weight. Then the weighted Value vectors are added together.

```mermaid
flowchart TD
    A["Attention weights"] --> W1["Weight for 'animal'"]
    A --> W2["Weight for 'street'"]
    A --> W3["Weight for 'tired'"]
    V1["Value: animal"] --> M1["Multiply"]
    V2["Value: street"] --> M2["Multiply"]
    V3["Value: tired"] --> M3["Multiply"]
    W1 --> M1
    W2 --> M2
    W3 --> M3
    M1 --> SUM["Add weighted Value vectors"]
    M2 --> SUM
    M3 --> SUM
    SUM --> OUT["Context vector for 'it'"]
```

The result is a **context vector** for the token whose Query we started with.

![How attention weights combine Value vectors into a context vector](./images/weighted-values.svg)

In simple words: the token gathers information from other tokens, giving more importance to the tokens with higher attention weights.

### 5. Repeat this for every token

So far, we followed the calculation for the Query of "it". The model performs the attention calculation for every token in the sequence.

For each token, it:
1. Takes that token's Query.
2. Compares it with the Keys.
3. Calculates attention scores.
4. Applies Softmax to get attention weights.
5. Uses those weights to combine the Value vectors.
6. Produces a context-aware output for that token.

At the end, we have an updated representation for every token.

```mermaid
flowchart TD
    A["Input token representations"] --> B["Self-attention"]
    B --> C1["Query for 'The'"]
    B --> C2["Query for 'animal'"]
    B --> C3["Query for 'it'"]
    B --> C4["Query for 'tired'"]
    C1 --> D1["Context-aware output"]
    C2 --> D2["Context-aware output"]
    C3 --> D3["Context-aware output"]
    C4 --> D4["Context-aware output"]
```

## What is a context vector?

A context vector is the output representation produced for a token by the attention calculation.

It combines information from the Value vectors of tokens in the sequence, according to the attention weights.

**The token's representation is updated with information from other relevant tokens.**

This helps the model represent a token differently depending on the context around it.

## Why do we need Multi-Head Self-Attention?

One attention head performs one attention calculation using its own learned Query, Key and Value projections.

But a sentence can contain many kinds of relationships. Transformers therefore use multiple attention heads in parallel.

Different heads may learn different patterns, for example:
- Relationships between nearby words.
- Relationships between words that are far apart.
- Other useful patterns in the sequence.

These are examples of patterns heads might learn. Heads do not have fixed, pre-assigned roles.

```mermaid
flowchart TD
    A["Input representations"] --> H1["Attention head 1"]
    A --> H2["Attention head 2"]
    A --> H3["Attention head 3"]
    H1 --> C["Concatenate head outputs"]
    H2 --> C
    H3 --> C
    C --> P["Output projection"]
    P --> O["Multi-head attention output"]
```

Each head has its own learned Q, K and V projections and produces its own output. The outputs are concatenated and passed through an output projection.

## A note about decoder-only LLMs: causal attention

Many LLMs that generate text use **causal (masked) self-attention**.

This means a token can attend to itself and earlier tokens, but it cannot look at future tokens.

For example, when processing the word "it" in our sentence, the model can use the preceding tokens. It cannot use the later word "tired" at that position during causal next-token training or generation.

This restriction prevents the model from seeing future information when it is supposed to predict the next token.

For example, when processing "it", the model cannot look ahead at "tired". It can use the earlier context. When processing a later position, such as the final full stop, it can attend to the tokens before that position, including "tired".

## The complete attention flow

```mermaid
flowchart TD
    A["Input representations"] --> B["Create Q, K and V"]
    B --> C["Compare Queries with Keys"]
    C --> D["Raw attention scores"]
    D --> E["Scale scores"]
    E --> F["Softmax"]
    F --> G["Attention weights"]
    G --> H["Weighted sum of Value vectors"]
    H --> I["Context-aware outputs"]
    I --> J["Repeat across attention heads"]
    J --> K["Concatenate head outputs"]
    K --> L["Output projection"]
    L --> M["Multi-head attention output"]
```

The scaled dot-product attention calculation is often written as:

```text
Attention(Q, K, V) = softmax((QKᵀ) / √dₖ) V
```

Don't worry about memorizing the formula yet. It represents the same steps we just walked through:

1. Compare Q and K using dot products.
2. Scale the scores.
3. Apply Softmax to get weights.
4. Use the weights to combine V.

## Quick recap

| Concept | My understanding |
|---|---|
| Self-attention | Each token gathers information from other tokens in the sequence |
| Query (Q) | What information am I looking for? |
| Key (K) | What information do I contain that another token can match with? |
| Value (V) | What information can I provide? |
| Dot product | Compares a Query with a Key to produce a raw attention score |
| Softmax | Converts scores into positive weights that add up to 1 |
| Attention weights | Show how much each token contributes for a given Query |
| Context vector | Updated representation produced by combining weighted Value vectors |
| Multi-head attention | Multiple attention heads perform attention in parallel; their outputs are combined |
| Causal attention | Prevents a token from attending to future tokens |

## Questions to check my understanding

1. Why do we need self-attention after embeddings?
2. What are Query, Key and Value?
3. What does the dot product between a Query and a Key give us?
4. Why do we apply Softmax to the attention scores?
5. How do attention weights and Value vectors produce a context vector?
6. Why do we use multiple attention heads?
7. What does causal masking prevent in a decoder-only LLM?

## Next step

I now understand how self-attention calculates attention scores and uses them to create context-aware token representations.

But self-attention is only one part of a Transformer block. I still need to understand the other components — especially the feed-forward network (MLP), residual connections and normalization.

After that, I can connect the complete Transformer stack to the next-token prediction process and understand how the model produces logits.

Next: [Step 4: Logits](step-4-logits.md).
