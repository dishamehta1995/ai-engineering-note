# Step 3: Self-Attention

In this step, the model starts figuring out how tokens in a sentence are related to each other. It looks at other tokens in the sequence and uses that information to understand each token in context.

## Where are we coming from?

In the previous step, we learned about embeddings. We now have:
- An embedding vector for each token.
- Positional information, which helps the model understand where each token appears.

But each token's representation still needs information from the other tokens in the sentence. This is where **self-attention** comes in.

## What is self-attention?

Self-attention is a mechanism where each token looks at other tokens in the same sequence to decide how much information it should take from them.

**Each token looks at the other tokens to understand its context.**

### Example

> The animal didn't cross the street because it was tired.

To understand the word "it", the model needs to connect it with "animal". Self-attention helps the model learn relationships like this by allowing tokens to pay attention to other tokens in the sentence.

## What happens inside self-attention?

Let's follow the calculation one step at a time.

![Self-attention overview: tokens become context-aware representations](./images/self-attention-overview.svg)

*Big picture: the model creates Q, K and V, calculates attention weights, and uses them to build context-aware representations.*

### 1. Create Query, Key and Value vectors

For every token, the model creates three vectors:

- **Query (Q):** What information am I looking for?
- **Key (K):** What information do I contain? How can another token match with me?
- **Value (V):** What information do I provide if another token pays attention to me?

The model creates these vectors by applying learned transformations to the token representations.

~~~mermaid
flowchart TD
    A["Token representations"] --> B["Learned projections"]
    B --> Q["Query (Q)<br/>What am I looking for?"]
    B --> K["Key (K)<br/>How can I be matched?"]
    B --> V["Value (V)<br/>What information do I provide?"]
~~~

Think of it this way:
- Query is the question a token is asking.
- Key helps other tokens decide whether this token is relevant to their question.
- Value is the information this token can contribute.

### 2. Compare Queries and Keys to calculate attention scores

A token compares its Query with the Key of every token in the sequence — including its own Key.

The comparison is done using a **dot product**. The dot product gives a score that indicates how well a Query matches a Key. A higher score means a stronger match before normalization.

For example:

~~~text
Query = [2, 3]
Key   = [4, 1]

Dot product:
(2 × 4) + (3 × 1)
= 8 + 3
= 11
~~~

So, the raw attention score is **11**.

The model does this comparison between a token's Query and all the Keys.

~~~mermaid
flowchart TD
    Q["Query for the token 'it'"] --> C["Compare with every Key"]
    C --> K1["Key: The"]
    C --> K2["Key: animal"]
    C --> K3["Key: tired"]
    K1 --> S1["Raw score"]
    K2 --> S2["Raw score"]
    K3 --> S3["Raw score"]
~~~

The scores shown here are illustrative. They are called **attention scores**. At this stage, they are raw scores — they are not yet attention weights.

### 3. Scale the scores and apply Softmax

Before applying Softmax, the scores are scaled by dividing them by the square root of the Key vector size (√dₖ).

Why scale them? When vector dimensions are large, dot products can become large too. Scaling helps keep the scores in a range that makes Softmax behave more reliably during training.

Then the model applies **Softmax**.

Softmax converts the scores into weights:
- Each weight is positive.
- All weights for one Query add up to 1.
- A higher weight means that token contributes more information to the result.

For example, imagine Softmax produces these weights:

~~~text
Token:    The     animal    tired
Weight:   11%      84%       5%
~~~

These are illustrative weights, not the calculated Softmax result of the example dot-product scores above.

**Attention scores → Softmax → Attention weights**

The matrix below is an example of an **attention heatmap**. Read across a row to see where one token's Query places its attention. Darker cells represent higher weights. The numbers are illustrative, and each row sums to 1.

![Illustrative attention heatmap](./images/attention-heatmap.svg)

### 4. Use attention weights to combine Value vectors

Now that the model has attention weights, it uses them to combine the Value vectors.

A token's Value vector is multiplied by its attention weight. Then all the weighted Value vectors are added together.

~~~mermaid
flowchart TD
    A["Attention weights"] --> W1["Weight for The"]
    A --> W2["Weight for animal"]
    A --> W3["Weight for tired"]
    V1["Value: The"] --> M1["Multiply"]
    V2["Value: animal"] --> M2["Multiply"]
    V3["Value: tired"] --> M3["Multiply"]
    W1 --> M1
    W2 --> M2
    W3 --> M3
    M1 --> SUM["Add weighted Value vectors"]
    M2 --> SUM
    M3 --> SUM
    SUM --> OUT["Context vector"]
~~~

The result is a **context vector** for the token whose Query we started with.

![How attention weights combine Value vectors into a context vector](./images/weighted-values.svg)

In simple words: the token gathers information from the other tokens, giving more importance to the tokens with higher attention weights.

### 5. Repeat this for every token

So far, we followed the calculation for one token's Query. But the model does this for every token:

1. Take that token's Query.
2. Compare it with all the Keys.
3. Calculate attention scores.
4. Apply Softmax to get attention weights.
5. Use those weights to combine the Value vectors.
6. Produce that token's context vector.

At the end, we have a new context-aware representation for every token.

~~~mermaid
flowchart TD
    A["Input token representations"] --> B["Self-attention calculation"]
    B --> C1["Token 1 Query"]
    B --> C2["Token 2 Query"]
    B --> C3["Token 3 Query"]
    C1 --> D1["Context vector 1"]
    C2 --> D2["Context vector 2"]
    C3 --> D3["Context vector 3"]
    D1 --> E["Context-aware token representations"]
    D2 --> E
    D3 --> E
~~~

## What is a context vector?

A context vector is the updated representation produced for a token by the attention calculation. It combines information from the token's own Value vector and the Value vectors of other tokens, according to the attention weights.

**The token's representation is updated with information from other relevant tokens.**

This helps the model represent a token differently depending on the sentence around it.

## Why do we need Multi-Head Self-Attention?

One attention head performs one attention calculation using its own learned Query, Key and Value projections.

But a sentence can contain many kinds of relationships. So, Transformers use multiple attention heads in parallel.

Different heads may learn different patterns, for example:
- Relationships between nearby words.
- Relationships between words that are far apart.
- Other useful patterns in the sequence.

These are examples of patterns heads *might* learn. Heads do not have fixed, pre-assigned roles.

~~~mermaid
flowchart TD
    A["Input representations"] --> H1["Attention head 1"]
    A --> H2["Attention head 2"]
    A --> H3["Attention head 3"]
    H1 --> C["Concatenate head outputs"]
    H2 --> C
    H3 --> C
    C --> P["Output projection"]
    P --> O["Multi-head attention output"]
~~~

Each head has its own learned Q, K and V projections and produces its own output. The outputs from all heads are **concatenated** and then passed through an output projection to create the multi-head attention output.

## The complete attention flow

~~~mermaid
flowchart TD
    A["Input embeddings + positional information"] --> B["Create Q, K and V"]
    B --> C["Compare Queries with Keys"]
    C --> D["Raw attention scores"]
    D --> E["Scale scores"]
    E --> F["Softmax"]
    F --> G["Attention weights"]
    G --> H["Weighted sum of Value vectors"]
    H --> I["Context vectors"]
    I --> J["Repeat across attention heads"]
    J --> K["Concatenate head outputs"]
    K --> L["Output projection"]
    L --> M["Multi-head attention output"]
~~~

The scaled dot-product attention calculation is often written as:

~~~text
Attention(Q, K, V) = softmax((QKᵀ) / √dₖ) V
~~~

Don't worry about memorizing the formula yet. It represents the same steps we just walked through:

1. Compare Q and K using dot products.
2. Scale the scores.
3. Apply Softmax to get weights.
4. Use the weights to combine V.

## Quick recap

| Concept | My understanding |
|---|---|
| Self-attention | Each token looks at other tokens to gather relevant information |
| Query (Q) | What information am I looking for? |
| Key (K) | What information do I contain, so another token can match with me? |
| Value (V) | What information can I provide? |
| Dot product | Compares a Query with a Key to produce a raw attention score |
| Softmax | Converts scores into positive weights that add up to 1 |
| Attention weights | Show how much each token contributes to the result for a given Query |
| Context vector | Updated representation for a token after combining weighted Value vectors |
| Multi-head attention | Multiple attention heads perform attention in parallel; their outputs are combined |

## Questions to check my understanding

1. Why do we need self-attention after embeddings?
2. What are Query, Key and Value?
3. What does the dot product between a Query and a Key give us?
4. Why do we apply Softmax to the attention scores?
5. How do attention weights and Value vectors produce a context vector?
6. Why do we use multiple attention heads?

## Next step

I now understand how self-attention calculates attention scores and uses them to create context-aware token representations.

Next, I want to understand what happens after the transformer processes these representations — including **logits** and how the model predicts the next token.
