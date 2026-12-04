# Step 2: Embeddings

In the previous step, we converted our input text into a sequence of token IDs.

Let's continue with the same sentence:

> "The animal didn't cross the street because it was tired."

The tokenizer gave us a sequence of token IDs. But these IDs are only identifiers. The number assigned to a token does not tell the model what the token represents.

The model needs numerical representations it can work with. This is where **embeddings** come in.

## Why do we need embeddings?

Imagine two tokens have IDs 100 and 101.

Does that mean their meanings are similar because their IDs are close?

No. Token IDs are arbitrary identifiers from the tokenizer's vocabulary. Their numerical distance does not represent similarity or meaning.

The model uses each token ID to look up a learned vector. This vector is the token's embedding.

## What is an embedding?

An embedding is a vector — a list of numbers — that represents a token in the model.

For example, a token's embedding might look like this:

```text
[0.12, -0.45, 0.78, 0.33, ...]
```

Real models use vectors with many more dimensions. These numbers are learned during training.

An embedding is not a dictionary definition of a word. It is a learned numerical representation that helps the model process language patterns.

## What is an embedding matrix?

Think of the embedding matrix as a giant lookup table in a typical LLM.

- Each row corresponds to a token ID in the vocabulary.
- Each row contains that token's embedding vector.
- The number of values in each vector is called the **embedding dimension**.

For example, imagine a model has:
- A vocabulary of 50,000 tokens
- An embedding dimension of 4

Its embedding matrix would have 50,000 rows and 4 columns.

This is a simplified example. Real models generally use much larger dimensions.

## How does the embedding lookup work?

For our sentence, the process looks like this:

```mermaid
flowchart TD
    A["Token IDs<br/>[101, 245, 892, 56, ...]"] --> B["Embedding matrix<br/>Learned lookup table"]
    B --> C["Look up row for token ID 101"]
    B --> D["Look up row for token ID 245"]
    B --> E["Look up row for token ID 892"]
    C --> F["Vector for 'The'"]
    D --> G["Vector for ' animal'"]
    E --> H["Vector for ' didn'"]
    F --> I["Sequence of embedding vectors"]
    G --> I
    H --> I
```

In simple terms:

1. The model receives a token ID.
2. It uses that ID as an index to look up the matching row in the embedding matrix.
3. That row gives it the token's embedding vector.
4. It repeats this for every token in the input sequence.
5. The vectors are kept in the original token order and form a matrix.

The result is a sequence of vectors — one vector for each input token.

**Important:** The token ID is used to find the vector. The Transformer works with the vectors and later hidden representations, not with the token ID as if its numerical value carried meaning.

## What does an embedding dimension mean?

The **embedding dimension** is simply the number of values in each token vector.

For example, if a model uses an embedding dimension of 4, a token might be represented as:

```text
"The" → [0.12, -0.45, 0.78, 0.33]
```

If our input has 12 tokens and each embedding has 4 values, the resulting sequence matrix has 12 rows and 4 columns:

```text
             Embedding dimensions
             1      2      3      4
"The"       [0.12, -0.45, 0.78, 0.33]
"animal"    [0.21,  0.18, 0.52, 0.61]
"didn't"    [ ...                    ]
...
"tired"     [ ...                    ]
"."         [ ...                    ]

             12 tokens × 4 dimensions
```

The values above are only for illustration.

## Do similar words have similar embeddings?

The model learns its embedding values during training.

These learned representations can capture useful language patterns. Tokens that appear in similar contexts may develop related representations.

However:
- An embedding is not a fixed dictionary meaning.
- Similarity is not guaranteed just because two words look alike.
- The embedding values are learned as part of the model's training.

## What about the position of each token?

There is another important detail.

The model needs to know not only **which tokens** are present, but also **where they appear** in the sequence.

Consider:

> "The animal didn't cross the street because it was tired."

The order of the tokens matters. If we rearrange them, the sentence can mean something different.

The token embedding lookup gives us a vector for each token, but the model also needs positional information.

### How is positional information incorporated?

Transformer models use positional techniques to represent token order.

One common approach is to add a positional vector to each token embedding:

```text
Token embedding
       +
Positional vector
       |
       v
Input representation
```

Not every model adds positional vectors in exactly this way. Some models use techniques such as **rotary positional embeddings (RoPE)**, which incorporate positional information within the attention mechanism by changing how query and key representations are used.

So, the important idea is: the model needs information about both the token and its position. Different Transformer architectures provide that information in different ways.

## Putting Step 1 and Step 2 together

Let's connect what we have learned so far:

```mermaid
flowchart TD
    A["Input text<br/>The animal didn't cross the street because it was tired."] --> B["Tokenization"]
    B --> C["Token IDs"]
    C --> D["Embedding lookup"]
    D --> E["Token embedding vectors"]
    E --> F["Positional information is incorporated"]
    F --> G["Input representations"]
    G --> H["Next: Transformer blocks"]
```

At this point, the text has been converted into numerical vectors, with positional information available to the model.

These representations are what enter the Transformer.

## Summary: What, Why and How?

**1. What are embeddings?**

Embeddings are learned vectors of numbers that represent tokens in a multidimensional space.

**2. Why do we need them?**

Token IDs are only identifiers; their numerical values do not represent meaning. Embeddings provide learned representations that the model can use to process language patterns and relationships.

**3. How do they work?**

A token ID is used to look up the corresponding row in the embedding matrix. Each token gets a vector, and the vectors form a sequence matrix. Positional information is also incorporated so the model can account for token order.

## Next step

We now have a sequence of token representations, with information about token identity and position.

But how does the model use the other tokens in the sentence to understand each token in context?

Next: [Step 3: Self-Attention](step-3-self-attention.md).
