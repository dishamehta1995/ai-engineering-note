# What is an LLM?

LLM stands for **Large Language Model**.

An LLM is an AI model trained on a very large amount of data so that it can learn patterns in language and generate human-like text.

## What makes an LLM special?

1. **Scale:** LLMs can have millions or billions of parameters. Parameters are values the model learns during training.
2. **General capabilities:** The same model can perform different tasks, such as answering questions, summarising text and generating content. We don't need to train a separate model for every task.
3. **In-context learning:** We can give examples in the prompt, and the model can use those examples to guide its answer. It does not mean the model is changing its parameters every time we give it an example.
4. **Emergent abilities:** As models become larger and training improves, they can show abilities that were not directly programmed as separate features. The exact meaning of "emergent" is still discussed by researchers.

## Limitations of LLMs

1. **Hallucinations:** An LLM can give an answer that sounds confident but is actually wrong.
2. **Understanding:** LLMs learn patterns from data. They do not understand the world in exactly the same way humans do.
3. **Bias:** They can repeat biases that exist in their training data.
4. **Context window:** A model can only process a limited amount of text in one request. This limit is called the context window.
5. **Computational resources:** Training and running large models can require a lot of computing power and can be expensive.

LLMs can also struggle with things like ambiguity, sarcasm, humour and cultural context.
