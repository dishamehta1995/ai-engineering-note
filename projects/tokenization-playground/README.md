# Tokenization Playground

A browser-only Next.js application for comparing how different LLM tokenizers split the same input.

## Supported tokenizers

| Model | Integration | Tokenizer source |
| --- | --- | --- |
| OpenAI GPT-4o | js-tiktoken · o200k_base | Encoding data bundled with the npm package |
| Meta Llama 3.2 Instruct | @huggingface/transformers · AutoTokenizer | unsloth/Llama-3.2-3B-Instruct |
| Qwen 2.5 Instruct | @huggingface/transformers · AutoTokenizer | Qwen/Qwen2.5-7B-Instruct |

The Hugging Face integrations download tokenizer configuration and vocabulary assets only. They do not download model weights or run model inference.

## Features

- Raw Text mode tokenizes only the supplied text, without adding model special tokens.
- Chat Template (+ Roles) mode accepts a system prompt and user message.
- Uses each Hugging Face tokenizer's own apply_chat_template method for Llama and Qwen.
- Displays token counts, token pieces, visible whitespace markers, and hover details with token index and ID.
- Shows tokenizer loading and error states.
- Runs tokenization in the browser without API keys or Hugging Face authentication.

## Important accuracy note: GPT-4o chat mode

js-tiktoken provides the GPT-4o o200k_base encoding, but it does not expose OpenAI's complete private chat-request serializer. The playground therefore uses a ChatML-style message skeleton in GPT-4o Chat Template mode. Treat that panel as an educational approximation, not an exact API request or billing count.

Llama and Qwen use the chat templates published with their tokenizer configurations through Transformers.js.

## Create and run locally

Create a fresh Next.js project with the same foundation:

~~~bash
npx create-next-app@latest tokenization-playground --typescript --tailwind --app --src-dir --import-alias "@/*" --eslint
cd tokenization-playground
npm install js-tiktoken @huggingface/transformers
npm run dev
~~~

For this repository, the application is already scaffolded in this folder. Run:

~~~bash
cd projects/tokenization-playground
npm install
npm run dev
~~~

Open http://localhost:3000.

## Production build

~~~bash
npm run build
npm start
~~~


## Why Next.js for this project?

The initial idea was to build the playground with plain HTML, CSS and JavaScript. While exploring the implementation, the scope became clearer:

- Each model can require a different tokenizer package, vocabulary or remotely loaded tokenizer assets.
- The UI needs to manage asynchronous tokenizer loading, loading/error states and user input.
- The app has multiple modes, such as raw text and chat-template tokenization.
- The project may grow to support more tokenizers and experiments.

Next.js was selected to provide a structured React application and a foundation that can grow as the experiment expands. The tokenizer work still runs in the browser; Next.js is used for the application structure and UI, not as a requirement for server-side inference.

### Alternatives and trade-offs

| Option | Advantages | Trade-offs |
| --- | --- | --- |
| Plain HTML, CSS and JavaScript | Minimal setup; enough for a small single-tokenizer demo | State and UI organisation can become harder to maintain as modes and integrations grow |
| React with a build tool | Component model and explicit state management | Requires choosing and configuring the application tooling |
| Next.js | Familiar React structure, routing and room for future application features | More framework than a small static demo strictly needs |

**Decision:** Use Next.js because the intended scope includes multiple tokenizer integrations, asynchronous states and future extensions. This is a project-specific maintainability decision, not a claim that Next.js is required to run tokenizers in the browser.


## Architecture

~~~text
Browser UI
  |
  +-- Raw Text / Chat Template mode
  |
  +-- OpenAI adapter
  |     +-- js-tiktoken
  |     +-- o200k_base
  |
  +-- Hugging Face adapter
        +-- AutoTokenizer
        +-- Llama 3.2 tokenizer assets
        +-- Qwen 2.5 tokenizer assets
  |
  +-- Token IDs -> token pieces -> visual token pills
~~~

## Runtime and privacy

- All tokenization runs client-side.
- No API keys, backend routes, inference calls, or Hugging Face login are required.
- First use of Llama and Qwen requires an internet connection to download public tokenizer assets.
- Transformers.js uses browser-side caching for downloaded assets.
- The text entered into the playground is not sent to an AI inference endpoint.

## Bundling

next.config.ts aliases sharp and onnxruntime-node to false for the browser-focused Transformers.js integration. The npm scripts explicitly select Webpack so this configuration is applied.

## Current limitations

- GPT-4o Chat Template mode is illustrative and does not claim exact API billing parity.
- Provider-specific APIs for Gemini and Claude are not included because this project is intentionally zero-API-key and browser-only.
- Tokenizer files are model-specific; choosing a different model requires loading that model's tokenizer configuration and assets.
- Browser cache availability and persistence are controlled by the browser.
