# Tokenization Explorer

A small browser-based tool that shows how many tokens a piece of text produces for a selected supported tokenizer.

## Problem statement

A user enters text, selects a supported model/encoding, and sees the token count and token IDs returned by that tokenizer.

## Scope

### In scope
- Plain HTML, CSS and Vanilla JavaScript
- Browser-native ES modules
- Tokenizer loaded from the `gpt-tokenizer` CDN
- A dropdown containing only model/encoding options supported by this implementation
- Input text and a tokenize action
- Token count, character count, and token ID breakdown
- Empty-input and tokenization-error states

### Out of scope for the first version
- Calling an LLM API
- Exact API billing estimates, including message/tool overhead
- Prompt optimization or rewriting
- Supporting every model/provider
- Implementing BPE or maintaining a tokenizer vocabulary ourselves

## Technical approach

The browser imports the tokenizer library directly:

```js
import { encode, decode } from "https://unpkg.com/gpt-tokenizer/esm/main.js";
```

The initial implementation uses the package's default encoding. The UI must describe the selected model/encoding accurately; do not imply that all models use the same tokenizer.

## Data flow

```mermaid
flowchart TD
  A[User enters text] --> B[Select supported model/encoding]
  B --> C[User clicks Tokenize]
  C --> D[Encode text with selected tokenizer]
  D --> E[Token IDs]
  E --> F[Count tokens]
  E --> G[Render token breakdown]
```

## Run locally

Because the application uses browser ES module imports, serve the folder over HTTP rather than opening `index.html` through `file://`.

For example, use the VS Code Live Server extension and open `index.html`.

## Known limitations

- Token count is for the input text passed to the tokenizer. It is not necessarily the complete token usage of an API request.
- API requests may include message framing, system instructions, conversation history, tool definitions, and other overhead.
- The supported model list must stay aligned with verified tokenizer/encoding compatibility.
- CDN availability and browser network access are required.

## Learning goals

- Understand how a tokenizer library maps text to token IDs.
- Inspect the output of `encode()` and `decode()`.
- Separate tokenization logic from DOM rendering.
- Experiment with how text changes affect token counts.
