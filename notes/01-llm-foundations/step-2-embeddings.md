# Step 2: Embeddings

Now that we have token IDs, the next step is to convert them into vectors. This is where **embeddings** come in.

## Why do we need embeddings?

A token ID is just a number assigned to a token. The number itself does not tell the model what the token represents.

For example, token ID 100 is not more meaningful than token ID 101. The difference between these numbers does not tell us whether the words are related.

The model needs a better numerical representation to work with. Embeddings provide that representation.

## How do embeddings work?

Think of embeddings as a giant lookup table.

Every model has an embedding matrix. This matrix contains rows of numbers, and each row belongs to a token ID.

When a token ID comes in:

1. The model looks up that ID in the embedding matrix.
2. It gets the vector (a list of numbers) from the matching row.
3. It does this for every token in the input sequence.
4. All these vectors form a matrix, which is passed to the next part of the model.

A simple example:

```text
Token IDs:       [  10,  25,  42 ]
                   |    |    |
                   v    v    v
              Embedding matrix
                   |    |    |
                   v    v    v
Vectors:        [v1]  [v2]  [v3]
                   \    |    /
                    \   |   /
                 Sequence matrix
```

The actual vectors contain many numbers. I am using v1, v2 and v3 just to keep the example simple.

## What does a vector mean here?

A vector is simply a list of numbers.

For example:

```text
[0.12, -0.45, 0.78, 0.33, ...]
```

The number of values in each vector is called the **embedding dimension**.

The embedding matrix has:
- One row for each token in the vocabulary.
- A fixed number of values in each row (the embedding dimension).

## Do similar words have similar vectors?

The model learns these vectors during training.

Over time, the vectors can capture useful relationships between tokens. For example, words that are used in similar contexts may have related vector representations.

This is one way the model learns patterns from language. The vectors are not dictionary definitions of words.

## What about the position of each token?

There is one more thing to consider.

The model also needs to know the order of tokens in a sentence. The embedding lookup gives us a vector for each token, but we also need information about where each token appears.

For example:

```text
"Dog bites man"
"Man bites dog"
```

The same words are present, but the order changes the meaning.

So models also use **positional information** to keep track of token positions.

Some models add positional values to token embeddings. Other models use a different technique. The exact approach depends on the model architecture.

For now, remember this: the model needs information about both the token and its position in the sequence.

## Quick recap

| Concept | My understanding |
|---|---|
| Embedding | A vector of numbers looked up for a token ID |
| Embedding matrix | A lookup table containing vectors for the vocabulary |
| Embedding dimension | The number of values in each vector |
| Positional information | Information that tells the model where tokens appear in a sequence |

## Questions to check my understanding

1. Why do we need embeddings if we already have token IDs?
2. What does one row in an embedding matrix represent?
3. What is the embedding dimension?
4. Why does a model need positional information?

## Previous step

[Step 1: Tokenization](step-1-tokenization.md).
