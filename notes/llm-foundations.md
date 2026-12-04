# LLM Foundations: NLP, LLMs, Tokens and Embeddings

These are my notes from learning the basics of NLP and how an LLM processes text. I am writing the concepts in my own words and improving my understanding as I go.

## 1. What is NLP?

NLP stands for **Natural Language Processing**.

It is a field of AI and machine learning that focuses on working with human language. The goal is to help computers process language, find patterns in it and generate language.

It is not just about understanding individual words. In many cases, the computer also needs to look at the context of a word or sentence to figure out what it means.

### Common NLP tasks

1. **Classifying a sentence:** Finding out what a sentence is about or which category it belongs to. For example, checking whether a review is positive or negative.
2. **Classifying words in a sentence:** Identifying whether a word is a noun, verb or adjective. It can also identify names of people, places or organisations. This is called Named Entity Recognition (NER).
3. **Generating text:** Completing a prompt or generating a response.
4. **Finding an answer from text:** Given a question and some context, finding an answer using the information in that context.
5. **Changing or shortening text:** Translating text into another language or summarising a long passage.

NLP is not limited to written text. It is also used in speech-related tasks, such as converting audio into text.

Image understanding and image captioning are mainly computer vision tasks. They can also be combined with language models in multimodal AI systems.

### Why is NLP important?

Many things we build with LLMs are language tasks: answering questions, summarising text, extracting information, classifying messages and generating responses. NLP helps us understand these tasks.

## 2. What is an LLM?

LLM stands for **Large Language Model**.

An LLM is an AI model trained on a very large amount of data so that it can learn patterns in language and generate human-like text.

### What makes an LLM special?

1. **Scale:** LLMs can have millions or billions of parameters. Parameters are values the model learns during training.
2. **General capabilities:** The same model can perform different tasks, such as answering questions, summarising text and generating content. We don't need to train a separate model for every task.
3. **In-context learning:** We can give examples in the prompt, and the model can use those examples to guide its answer. It does not mean the model is changing its parameters every time we give it an example.
4. **Emergent abilities:** As models become larger and training improves, they can show abilities that were not directly programmed as separate features. The exact meaning of "emergent" is still discussed by researchers.

### Limitations of LLMs

1. **Hallucinations:** An LLM can give an answer that sounds confident but is actually wrong.
2. **Understanding:** LLMs learn patterns from data. They do not understand the world in exactly the same way humans do.
3. **Bias:** They can repeat biases that exist in their training data.
4. **Context window:** A model can only process a limited amount of text in one request. This limit is called the context window.
5. **Computational resources:** Training and running large models can require a lot of computing power and can be expensive.

LLMs can also struggle with things like ambiguity, sarcasm, humour and cultural context.

## 3. How does an LLM work?

I am starting with this simplified flow:

~~~text
User input
   |
   v
Tokenization
   |
   v
Token IDs
   |
   v
Embeddings
   |
   v
More steps inside the model
   |
   v
Generated response
~~~

Let's understand the first two steps I have studied so far.

## 4. What are tokens?

A token is a small piece of text that a model works with.

A token can be:
- A complete word
- Part of a word
- A punctuation mark
- Sometimes a space or another small piece of text

So, one token is not always equal to one word.

### What is a token ID?

Each token in a tokenizer's vocabulary has a number assigned to it. This number is called a **token ID**.

For example, imagine the tokenizer converts a sentence into these IDs:

~~~text
"Hello world"
      |
      v
[15496, 1917]
~~~

These numbers are just an example. The actual IDs depend on which tokenizer is being used.

Computers and neural networks work with numbers, so the text is first converted into token IDs.

### How does tokenization work?

1. We give the tokenizer some text.
2. The tokenizer breaks the text into tokens.
3. It checks its vocabulary and maps each token to its token ID.
4. We get a sequence of numbers.

### What if a word is not in the vocabulary?

A tokenizer does not need to have every possible word as one entry in its vocabulary.

It can break an uncommon or long word into smaller pieces. This is called **subword tokenization**.

For example, imagine the word cryptocurrency is not available as one token. A tokenizer might split it into:

~~~text
cryptocurrency
      |
      v
crypto + currency
      |
      v
 token 1 + token 2
~~~

This is only an example. Different tokenizers can split the same word differently.

### Why do we need tokenization?

The model cannot directly process the raw text we type. Tokenization converts that text into token IDs, which the model can then convert into vectors.

Think of tokenization as the first step that converts our text into a format the model can work with.

### One important thing to remember

Every model does not necessarily use the same tokenizer or vocabulary. So the same sentence can have different token IDs or even a different number of tokens in different models.

## 5. What are embeddings?

Now that we have token IDs, the next step is to convert them into vectors. This is where **embeddings** come in.

### Why do we need embeddings?

A token ID is just a number assigned to a token. The number itself does not tell the model what the token represents.

For example, token ID 100 is not more meaningful than token ID 101. The difference between these numbers does not tell us whether the words are related.

The model needs a better numerical representation to work with. Embeddings provide that representation.

### How do embeddings work?

Think of embeddings as a giant lookup table.

Every model has an embedding matrix. This matrix contains rows of numbers, and each row belongs to a token ID.

When a token ID comes in:
1. The model looks up that ID in the embedding matrix.
2. It gets the vector (a list of numbers) from the matching row.
3. It does this for every token in the input sequence.
4. All these vectors form a matrix, which is passed to the next part of the model.

A simple example:

~~~text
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
~~~

The actual vectors contain many numbers. I am using v1, v2 and v3 just to keep the example simple.

### What does a vector mean here?

A vector is simply a list of numbers.

For example:

~~~text
[0.12, -0.45, 0.78, 0.33, ...]
~~~

The number of values in each vector is called the **embedding dimension**.

The embedding matrix has:
- One row for each token in the vocabulary.
- A fixed number of values in each row (the embedding dimension).

### Do similar words have similar vectors?

The model learns these vectors during training.

Over time, the vectors can capture useful relationships between tokens. For example, words that are used in similar contexts may have related vector representations.

This is one way the model learns patterns from language. The vectors are not dictionary definitions of words.

### What about the position of each token?

There is one more thing to consider.

The model also needs to know the order of tokens in a sentence. The embedding lookup gives us a vector for each token, but we also need information about where each token appears.

For example:

~~~text
"Dog bites man"
"Man bites dog"
~~~

The same words are present, but the order changes the meaning.

So models also use **positional information** to keep track of token positions.

Some models add positional values to token embeddings. Other models use a different technique. The exact approach depends on the model architecture.

For now, remember this: the model needs information about both the token and its position in the sequence.

## 6. Quick recap

| Concept | My understanding |
|---|---|
| NLP | A field of AI focused on working with human language |
| LLM | A model trained on large amounts of data to learn language patterns and generate text |
| Token | A small piece of text processed by the model |
| Token ID | A number assigned to a token by the tokenizer |
| Tokenization | Breaking text into tokens and converting them into IDs |
| Embedding | A vector of numbers looked up for a token ID |
| Embedding matrix | A lookup table containing vectors for the vocabulary |
| Positional information | Information that tells the model where tokens appear in a sequence |

## 7. Questions to check my understanding

1. Why do we convert text into tokens?
2. Is one token always equal to one word?
3. What is the difference between a token and a token ID?
4. Why do we need embeddings if we already have token IDs?
5. What does one row in an embedding matrix represent?
6. Why does a model need positional information?

## 8. What I need to learn next

I have understood how text gets converted into token IDs and how token IDs are looked up in the embedding matrix.

The next step is to understand what happens after embeddings: **how does the model use the surrounding tokens to understand the context of a token?**

That will lead me to attention and transformer internals.
