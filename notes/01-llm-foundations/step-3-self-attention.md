# Step 3: Self-Attention

In this step, the model starts figuring out how words in a sentence are related to each other.

It looks at the other words in the sequence and uses that information to understand each word in its context.

## Where are we coming from?

In the previous step, we learned about embeddings.

We now have:
- An embedding vector for each token.
- Positional information, which helps the model know where each token appears.

But there is still something missing.

Each token has its own representation, but how does it get information about the other tokens in the sentence?

This is where **self-attention** comes in.

## What is self-attention?

Self-attention is a mechanism where each token looks at other tokens in the same sequence to decide how much information it should take from them.

In simple words:

**Each word looks at the other words to understand its context.**

### Let's understand with an example

Consider this sentence:

> The animal didn't cross the street because it was tired.

What does "it" refer to?

To understand this sentence, we need to connect "it" with "animal".

Self-attention helps the model learn these relationships by allowing tokens to look at other tokens in the sentence.

### Visual flow

```text
Input sentence
      |
      v
Token embeddings + position information
      |
      v
Self-Attention
      |
      v
Each token looks at other tokens
      |
      v
Calculates attention weights
      |
      v
Combines information from other tokens
      |
      v
Updated token representations
(Context-aware representations)
```

## What happens inside self-attention?

Self-attention uses three things:

- **Query (Q):** What information am I looking for?
- **Key (K):** What information do I contain? How can others match with me?
- **Value (V):** What information do I provide if another token pays attention to me?

Think of it like this:

Imagine every token is asking a question.

- Query is the question.
- Key helps determine whether another token matches that question.
- Value is the information that token can contribute.

### How do Q, K and V work together?

Let's break it down:

1. Every token gets a Query, Key and Value vector.
2. The model compares Queries with Keys to calculate how much attention one token should give to another.
3. These scores are converted into attention weights.
4. The weights are used to combine the Value vectors.
5. The result is a new representation for each token.

### Visual explanation

```text
             Token representations
                      |
             -------------------
             |        |        |
             Q        K        V
             |        |        |
             |        v        |
             |   Compare Q & K |
             |        |        |
             |        v        |
             | Attention weights
             |        |
             |        v
             |  Combine Values
             |        |
             ---------|
                      v
              Context vector
```

The attention weights tell the model how much information to take from each token.

For example, a token might give more attention to one word and less attention to another.

## What is a context vector?

A context vector is the updated representation of a token after it has used information from other tokens through attention.

In simple words:

**The original token representation gets updated with information from other relevant tokens.**

This means the representation now carries information about:
- The token itself.
- Its position in the sequence.
- Information gathered from other tokens.

So, instead of every token being represented independently, it now has information about its context.

## Why do we need Multi-Head Self-Attention?

You might have noticed that we are talking about attention, but LLMs often use **Multi-Head Self-Attention**.

Why multiple heads?

Because one attention head might learn one kind of relationship, while another head might learn a different kind.

For example, different heads might learn to focus on:

- Nearby words and sentence structure.
- Relationships between words that are far apart.
- Other useful patterns in the sentence.

These are examples of patterns heads *may* learn. Every head does not have a fixed role.

### Visual explanation

```text
             Input representations
                       |
          -------------------------
          |           |           |
       Head 1       Head 2      Head 3
          |           |           |
       Attention   Attention   Attention
          |           |           |
          -------------------------
                       |
                 Combine outputs
                       |
                       v
              Updated representations
```

Each head performs its own attention calculation using its own Q, K and V projections.

The outputs from all heads are combined to produce the final output of the multi-head attention layer.

## What happens after attention?

After the attention calculation, we get updated representations for the tokens.

These representations contain information gathered from other tokens in the sequence.

The next parts of the transformer block process these representations further.

I will learn about the complete transformer block in the next topics.

## Quick recap

| Concept | My understanding |
|---|---|
| Self-attention | Each token looks at other tokens to gather relevant information |
| Query (Q) | What information am I looking for? |
| Key (K) | How can another token match my query? |
| Value (V) | What information can I provide? |
| Attention weights | How much attention one token gives to other tokens |
| Context vector | Updated token representation containing information from other tokens |
| Multi-head attention | Multiple attention heads learn different patterns in parallel |

## Questions to check my understanding

1. Why do we need self-attention after embeddings?
2. What are Query, Key and Value?
3. What do attention weights tell us?
4. What is a context vector?
5. Why do we use multiple attention heads?

## Next step

I understand the basic idea of self-attention now.

Next, I want to understand the actual calculation behind attention:

**How does the model calculate attention scores using Q, K and V?**
