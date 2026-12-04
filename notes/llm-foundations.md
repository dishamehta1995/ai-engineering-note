# LLM Foundations: NLP, LLMs, Tokens and Embeddings

> Learning note based on my first-pass explanations. The goal is to build a correct mental model before going deeper into transformer internals.

## 1. What is NLP?

**Natural Language Processing (NLP)** is a field at the intersection of computer science, artificial intelligence, machine learning and linguistics. It focuses on enabling computers to process, analyse and generate human language.

NLP is not only about recognising individual words. Many tasks require interpreting how words relate to one another in a sentence or a larger context.

### Common NLP tasks

| Task | What it does | Example |
|---|---|---|
| Text classification | Assigns a category to a piece of text | Sentiment analysis: positive, negative or neutral |
| Sequence / token classification | Assigns a label to each token or span | Part-of-speech tagging, named entity recognition |
| Text generation | Produces new text | Completing a sentence or drafting a response |
| Question answering | Finds or generates an answer using supplied context | Answering a question from a passage |
| Machine translation | Converts text from one language to another | English to Hindi |
| Summarisation | Produces a shorter version while retaining key information | Summarising an article |
| Sentence relationship tasks | Estimates how two sentences relate | Semantic similarity or natural-language inference |

NLP also connects to speech technologies such as speech recognition and speech-to-text. Image understanding and image captioning are more specifically computer vision or multimodal AI tasks, although they can be combined with language models.

### Why NLP matters in AI Engineering

LLM-powered applications build on many language-processing capabilities: classification, extraction, summarisation, question answering and generation. Knowing the task helps us choose the right model behaviour, prompt, output format and evaluation method.

## 2. What is an LLM?

A **Large Language Model (LLM)** is a machine-learning model trained on large collections of text (and, in some systems, other modalities) to model language and generate text.

A common way to use an autoregressive LLM is to provide a sequence of tokens and have the model predict a probability distribution for the next token. It generates a response by repeating this process.

### Common characteristics

1. **Scale:** Many LLMs have millions, billions or more learned parameters. The exact size varies; "large" does not mean every LLM has the same parameter count.
2. **General-purpose capabilities:** A single model can often perform several language tasks without being separately trained for each task.
3. **In-context learning:** A model can adapt its response to examples or instructions in the prompt, without changing its learned parameters during that interaction.
4. **Capabilities that emerge with scale:** Some abilities become more apparent as models and training improve. The term "emergent abilities" is used in this area, although how to define and measure emergence is still debated.

### Limitations

- **Hallucinations:** A model can produce plausible-sounding statements that are incorrect or unsupported.
- **Unreliable reasoning and factuality:** Fluent output is not proof that the answer is correct.
- **Bias:** Outputs can reflect biases in training data, fine-tuning data or the prompt.
- **Context limits:** A model can process only a bounded amount of context in a single request.
- **Compute and cost:** Training and serving capable models can require substantial compute, memory and energy.
- **Sensitivity to context:** Ambiguity, missing information, cultural references, sarcasm and humour can be difficult to interpret reliably.

### Important nuance: does an LLM understand language?

An LLM does not understand the world in the same way a human does. It learns statistical and structural patterns from training data and uses those patterns to predict outputs. Whether this counts as "understanding" depends on what we mean by understanding; avoid treating either human-like understanding or a complete absence of useful representations as a settled technical fact.

## 3. A first look at how an LLM processes text

A simplified high-level flow for a text-generation model is:

```mermaid
flowchart LR
    A[User input] --> B[Tokenization]
    B --> C[Token IDs]
    C --> D[Token embeddings]
    D --> E[Position information]
    E --> F[Transformer layers]
    F --> G[Next-token scores]
    G --> H[Token selection]
    H --> I[Generated token]
    I --> J{Continue?}
    J -- Yes --> F
    J -- No --> K[Detokenized response]
```

This is a simplified mental model. Actual architectures and positional methods vary. The next sections focus on tokenization and embeddings; transformer layers and generation will be documented as they are studied.

## 4. Tokens and tokenization

### What is a token?

A **token** is a unit used by a model's tokenizer to represent text. Depending on the tokenizer and the input, a token may represent a whole word, part of a word, punctuation, whitespace or another byte/character-level unit.

A token is not necessarily the same thing as a word.

A **token ID** is the integer identifier assigned to a token in a tokenizer's vocabulary. The model receives token IDs rather than raw text.

### Why tokenize text?

Neural language models operate on numerical representations. Tokenization provides a consistent way to convert text into a sequence of vocabulary IDs that the model can process.

It is a bridge between raw text and the model's numerical input representation.

### How does it work?

1. A tokenizer applies its tokenization rules to the input text.
2. It splits the text into tokens according to its vocabulary and algorithm.
3. Each token is mapped to its integer token ID.
4. The result is a sequence of IDs.

For example, the exact tokenization of `cryptocurrency` depends on the tokenizer. One tokenizer might split it into `crypto` + `currency`; another might split it differently or represent it as a single token. This is an illustrative example, not a universal rule.

### Vocabulary and subword tokenization

A tokenizer has a finite vocabulary. Common text patterns may have their own token IDs. Less common words can be represented as multiple smaller units, often using subword tokenization. Some tokenizers use byte-level approaches so they can represent text beyond a fixed list of whole words.

Different models can use different tokenizers and vocabularies. Therefore, the same text can produce different token IDs and token counts across models.

### Correcting my initial mental model

| Initial explanation | More precise explanation |
|---|---|
| Every word becomes a token. | A token can be a word, subword, punctuation, whitespace or byte-level unit. |
| Every model has a fixed number for each word. | A tokenizer maps vocabulary entries to IDs; tokenizers differ between models. |
| Computers only understand numbers. | Neural networks process numerical representations. Token IDs are the input symbols, which are then mapped to vectors. |
| An unknown word is always split into known words. | Tokenizers use their specific subword or byte-level algorithm; the split is not necessarily into meaningful whole words. |

## 5. Embeddings

### What is an embedding?

An **embedding** is a vector of numbers that represents a token (or, in other contexts, another item such as a sentence, image or document) in a continuous, multidimensional space.

Token IDs are discrete identifiers. Embeddings map those IDs to dense numerical vectors that a neural network can process.

### Why do we need embeddings?

A token ID is just an identifier. The numerical difference between token ID 100 and token ID 101 does not mean those tokens are semantically related.

An embedding provides a learned vector representation that the model can use as input to its neural-network layers.

### How does the token embedding lookup work?

A model has a learned **embedding matrix**. Conceptually:

- Each row corresponds to a token ID in the vocabulary.
- Each row contains a vector of numbers.
- The vector length is the embedding dimension.
- Looking up a token ID retrieves its corresponding row.

If the vocabulary contains (V) tokens and the embedding dimension is (d), the embedding matrix has shape:

`V \times d`

For a sequence containing (n) tokens, looking up their embeddings produces a matrix with shape:

`n \times d`

This is the numerical representation passed onward through the model.

### A visual mental model

```text
Input text
   |
   v
Tokenizer
   |
   v
Token IDs:       [  42,  105,  900 ]
                    |     |     |
                    v     v     v
Embedding matrix (conceptual lookup table)
                    |     |     |
                    v     v     v
Vectors:          [v1]  [v2]  [v3]
                    \     |     /
                     \    |    /
                      Sequence matrix
                           |
                           v
                    Transformer layers
```

### Do similar words have similar embeddings?

Embedding vectors are learned during model training. They can capture useful relationships between tokens. Tokens used in similar contexts may develop related vector representations, and similarity measures can sometimes reveal semantic or syntactic relationships.

However, do not assume every pair of related words will always have nearby vectors. The geometry depends on the model, training process and representation being examined.

Also distinguish between:

- **Input token embeddings:** The initial learned vector looked up for each token ID.
- **Contextual representations:** The representations produced after the token information passes through transformer layers. These can depend on the surrounding sequence.

### What about token position?

A sequence is ordered, but a basic embedding lookup alone gives a vector for each token ID; it does not by itself explain where that token appeared in the sequence.

Models therefore include position information so they can make use of token order. Some architectures add positional vectors to token embeddings. Others use different mechanisms, such as rotary position embeddings (RoPE). The exact method depends on the architecture.

For now, the key idea is: **the model needs both token information and information about where tokens occur in the sequence.**

### Correcting my initial mental model

| Initial explanation | More precise explanation |
|---|---|
| Embeddings give token IDs meaning. | They provide learned numerical representations that make useful patterns available to the network; they are not dictionary definitions. |
| Similar words always have similar vectors. | Related usage can be reflected in vector relationships, but this is not guaranteed for every pair. |
| Every model adds a positional encoding matrix. | Models need position information, but the mechanism varies by architecture. |
| The embedding matrix can be any size. | Its dimensions are determined by the model's vocabulary size and embedding dimension. |

## 6. Key takeaways

- NLP is the broader field concerned with processing and generating human language.
- LLMs are machine-learning models that learn patterns from large datasets and can perform many language tasks.
- A token is not necessarily a whole word.
- A tokenizer converts text into token IDs using a vocabulary and tokenization algorithm.
- Token IDs are identifiers; embeddings map them to learned vectors.
- The embedding matrix is conceptually a lookup table from token IDs to vectors.
- Models also need position information to process ordered sequences.
- Initial token embeddings and later contextual representations are related but not the same thing.

## 7. Knowledge-check questions

Try answering these without looking at the note:

1. How is NLP different from an LLM?
2. Why is a token not necessarily a word?
3. What does a token ID represent?
4. Why can't we treat token IDs as meaningful numerical measurements?
5. What is an embedding matrix, and what do its rows represent?
6. Why does a model need position information?
7. What is the difference between an input token embedding and a contextual representation?

## 8. What to learn next

Continue with **Transformer internals**:

1. What problem does attention solve?
2. How does self-attention use information from other tokens in the sequence?
3. How do transformer layers turn initial token representations into contextual representations?

Do not move on just because the definitions look familiar. First, try explaining the token-ID-to-embedding lookup in your own words.
