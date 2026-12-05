"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

type Mode = "raw" | "chat";
type Status = "loading" | "ready" | "error";
type TokenView = { id: number; text: string };
type ModelResult = {
  status: Status;
  tokens: TokenView[];
  error?: string;
  template?: string;
  note?: string;
};
type HFTokenizer = {
  (text: string, options?: Record<string, unknown>): { input_ids: unknown };
  apply_chat_template: (
    messages: Array<{ role: string; content: string }>,
    options?: Record<string, unknown>,
  ) => unknown;
  decode: (ids: number[], options?: Record<string, unknown>) => string;
};
type TiktokenEncoding = {
  encode: (text: string, allowedSpecial?: Set<string>) => ArrayLike<number>;
  decode: (ids: number[]) => string;
};

const MODEL_IDS = {
  llama: "unsloth/Llama-3.2-3B-Instruct",
  qwen: "Qwen/Qwen2.5-7B-Instruct",
} as const;

const INITIAL_TEXT = "The animal didn't cross the street because it was tired.";
const INITIAL_SYSTEM = "You are a helpful assistant. Keep your answers clear and concise.";
const initialResult = (status: Status): ModelResult => ({ status, tokens: [] });

function toIds(value: unknown): number[] {
  if (Array.isArray(value)) {
    if (Array.isArray(value[0])) return value[0].map(Number);
    return value.map(Number);
  }
  if (value && typeof value === "object" && "data" in value) {
    return Array.from((value as { data: ArrayLike<number> }).data, Number);
  }
  return [];
}

function showToken(text: string): string {
  if (text.length === 0) return "∅";
  return text.replace(/ /g, "·").replace(/\n/g, "↵").replace(/\t/g, "⇥").replace(/\r/g, "␍");
}

function makeTokenViews(ids: number[], decode: (id: number) => string): TokenView[] {
  return ids.map((id) => ({ id, text: decode(id) }));
}

function renderOpenAIChat(systemPrompt: string, userMessage: string): string {
  const systemPart = systemPrompt.trim()
    ? "<|im_start|>system<|im_sep|>" + systemPrompt + "<|im_end|>\n"
    : "";
  return systemPart + "<|im_start|>user<|im_sep|>" + userMessage +
    "<|im_end|>\n<|im_start|>assistant";
}

function normalizeError(error: unknown): string {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

function TokenPills({ tokens }: { tokens: TokenView[] }) {
  if (tokens.length === 0) {
    return <p className="empty-state">Enter text to see its token boundaries.</p>;
  }

  return (
    <div className="token-list">
      {tokens.map((token, index) => {
        const hue = (index * 47 + 214) % 360;
        return (
          <span
            key={index}
            className="token-pill"
            style={{ "--token-color": "hsl(" + hue + " 82% 68%)" } as CSSProperties}
            title={"Token index: " + index + " · Token ID: " + token.id +
              " · Raw piece: " + JSON.stringify(token.text)}
          >
            <span className="token-index">{index}</span>
            {showToken(token.text)}
          </span>
        );
      })}
    </div>
  );
}

function ModelCard({
  name,
  subtitle,
  result,
  countNote,
}: {
  name: string;
  subtitle: string;
  result: ModelResult;
  countNote: string;
}) {
  const statusLabel = result.status === "ready" ? "Ready" :
    result.status === "loading" ? "Loading" : "Error";

  return (
    <section className="model-card">
      <div className="model-heading">
        <div>
          <h2 className="model-name">{name}</h2>
          <p className="model-subtitle">{subtitle}</p>
        </div>
        <span className={"status status-" + result.status}>
          <span aria-hidden="true">●</span>
          {statusLabel}
        </span>
      </div>

      {result.status === "loading" && (
        <>
          <div className="count-row">
            <span className="count">—</span>
            <span className="count-label">tokens</span>
          </div>
          <p className="result-caption">Loading tokenizer files and preparing the vocabulary…</p>
          <div className="loading-line" />
        </>
      )}

      {result.status === "error" && (
        <div className="notice" role="alert">
          Could not load this tokenizer. {result.error}
        </div>
      )}

      {result.status === "ready" && (
        <>
          <div className="count-row">
            <span className="count">{result.tokens.length.toLocaleString()}</span>
            <span className="count-label">tokens</span>
          </div>
          <p className="result-caption">
            {countNote}{result.note ? " · " + result.note : ""}
          </p>
          <div className="token-area">
            <h3 className="token-area-title">Token breakdown</h3>
            <TokenPills tokens={result.tokens} />
          </div>
          {result.template && (
            <details className="template-details">
              <summary>View rendered chat template</summary>
              <pre className="template-preview">{result.template}</pre>
            </details>
          )}
        </>
      )}
    </section>
  );
}

export default function TokenizationPlayground() {
  const [mode, setMode] = useState<Mode>("raw");
  const [rawText, setRawText] = useState(INITIAL_TEXT);
  const [systemPrompt, setSystemPrompt] = useState(INITIAL_SYSTEM);
  const [userMessage, setUserMessage] = useState(INITIAL_TEXT);

  const [encoding, setEncoding] = useState<TiktokenEncoding | null>(null);
  const [llamaTokenizer, setLlamaTokenizer] = useState<HFTokenizer | null>(null);
  const [qwenTokenizer, setQwenTokenizer] = useState<HFTokenizer | null>(null);

  const [openAIStatus, setOpenAIStatus] = useState<Status>("loading");
  const [llamaStatus, setLlamaStatus] = useState<Status>("loading");
  const [qwenStatus, setQwenStatus] = useState<Status>("loading");

  const [openAIError, setOpenAIError] = useState<string>();
  const [llamaError, setLlamaError] = useState<string>();
  const [qwenError, setQwenError] = useState<string>();

  const [openAIResult, setOpenAIResult] = useState<ModelResult>(initialResult("loading"));
  const [llamaResult, setLlamaResult] = useState<ModelResult>(initialResult("loading"));
  const [qwenResult, setQwenResult] = useState<ModelResult>(initialResult("loading"));

  useEffect(() => {
    let active = true;

    const loadOpenAI = async () => {
      try {
        const { getEncoding } = await import("js-tiktoken");
        const loadedEncoding = getEncoding("o200k_base");
        if (!active) return;
        setEncoding(loadedEncoding);
        setOpenAIStatus("ready");
      } catch (error) {
        if (!active) return;
        setOpenAIError(normalizeError(error));
        setOpenAIStatus("error");
      }
    };

    const loadHuggingFace = async (
      modelId: string,
      onLoad: (tokenizer: HFTokenizer) => void,
      onError: (message: string) => void,
    ) => {
      try {
        const { AutoTokenizer } = await import("@huggingface/transformers");
        const tokenizer = (await AutoTokenizer.from_pretrained(modelId)) as unknown as HFTokenizer;
        if (active) onLoad(tokenizer);
      } catch (error) {
        if (active) onError(normalizeError(error));
      }
    };

    void loadOpenAI();
    void loadHuggingFace(
      MODEL_IDS.llama,
      (tokenizer) => {
        setLlamaTokenizer(tokenizer);
        setLlamaStatus("ready");
      },
      (message) => {
        setLlamaError(message);
        setLlamaStatus("error");
      },
    );
    void loadHuggingFace(
      MODEL_IDS.qwen,
      (tokenizer) => {
        setQwenTokenizer(tokenizer);
        setQwenStatus("ready");
      },
      (message) => {
        setQwenError(message);
        setQwenStatus("error");
      },
    );

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const input = mode === "raw" ? rawText : userMessage;
    const system = systemPrompt;

    if (openAIStatus === "ready" && encoding) {
      try {
        if (mode === "raw") {
          const ids = Array.from(encoding.encode(input));
          setOpenAIResult({
            status: "ready",
            tokens: makeTokenViews(ids, (id) => encoding.decode([id])),
          });
        } else {
          const template = renderOpenAIChat(system, input);
          const allowedSpecial = new Set(["<|im_start|>", "<|im_sep|>", "<|im_end|>"]);
          const ids = Array.from(encoding.encode(template, allowedSpecial));
          setOpenAIResult({
            status: "ready",
            tokens: makeTokenViews(ids, (id) => encoding.decode([id])),
            template,
            note: "ChatML-style illustration; not an exact API billing count",
          });
        }
      } catch (error) {
        setOpenAIResult({ status: "error", tokens: [], error: normalizeError(error) });
      }
    } else if (openAIStatus === "error") {
      setOpenAIResult({ status: "error", tokens: [], error: openAIError });
    } else {
      setOpenAIResult(initialResult("loading"));
    }

    const calculateHF = (
      tokenizer: HFTokenizer | null,
      status: Status,
      error: string | undefined,
      setResult: (result: ModelResult) => void,
    ) => {
      if (status === "error") {
        setResult({ status: "error", tokens: [], error });
        return;
      }
      if (!tokenizer || status !== "ready") {
        setResult(initialResult("loading"));
        return;
      }

      try {
        if (mode === "raw") {
          const output = tokenizer(input, {
            add_special_tokens: false,
            return_tensor: false,
          });
          const ids = toIds(output.input_ids);
          setResult({
            status: "ready",
            tokens: makeTokenViews(ids, (id) => tokenizer.decode([id], {
              skip_special_tokens: false,
              clean_up_tokenization_spaces: false,
            })),
          });
        } else {
          const messages = [
            ...(system.trim() ? [{ role: "system", content: system }] : []),
            { role: "user", content: input },
          ];
          const template = tokenizer.apply_chat_template(messages, {
            tokenize: false,
            add_generation_prompt: true,
          }) as string;
          const output = tokenizer.apply_chat_template(messages, {
            tokenize: true,
            return_tensor: false,
            return_dict: false,
            add_generation_prompt: true,
          });
          const ids = toIds(output);
          setResult({
            status: "ready",
            tokens: makeTokenViews(ids, (id) => tokenizer.decode([id], {
              skip_special_tokens: false,
              clean_up_tokenization_spaces: false,
            })),
            template,
          });
        }
      } catch (error) {
        setResult({ status: "error", tokens: [], error: normalizeError(error) });
      }
    };

    calculateHF(llamaTokenizer, llamaStatus, llamaError, setLlamaResult);
    calculateHF(qwenTokenizer, qwenStatus, qwenError, setQwenResult);
  }, [
    mode, rawText, systemPrompt, userMessage, encoding, openAIStatus, openAIError,
    llamaTokenizer, llamaStatus, llamaError, qwenTokenizer, qwenStatus, qwenError,
  ]);

  const inputLength = useMemo(
    () => Array.from(mode === "raw" ? rawText : userMessage).length,
    [mode, rawText, userMessage],
  );

  return (
    <main className="app-shell">
      <header className="mb-8">
        <p className="eyebrow">AI Engineering · Interactive experiment</p>
        <h1 className="hero-title">Tokenization Playground</h1>
        <p className="hero-copy">
          Same text. Different token boundaries. Compare how GPT-4o, Llama 3.2 and Qwen 2.5
          break text into tokens—entirely in your browser.
        </p>
      </header>

      <section className="input-panel mb-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-extrabold tracking-wide text-slate-100">INPUT</h2>
            <p className="mt-1 text-xs text-slate-500">
              {inputLength.toLocaleString()} characters · no prompt is sent to an AI model
            </p>
          </div>
          <div className="mode-switch" role="group" aria-label="Tokenization mode">
            <button type="button" className="mode-button" aria-pressed={mode === "raw"} onClick={() => setMode("raw")}>
              Raw Text
            </button>
            <button type="button" className="mode-button" aria-pressed={mode === "chat"} onClick={() => setMode("chat")}>
              Chat Template (+ Roles)
            </button>
          </div>
        </div>

        {mode === "raw" ? (
          <label>
            <span className="field-label">Text to tokenize</span>
            <textarea
              className="text-input"
              value={rawText}
              onChange={(event) => setRawText(event.target.value)}
              placeholder="Enter text in English, Hindi, Marathi, code, emojis…"
              spellCheck={false}
            />
          </label>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <label>
              <span className="field-label">System prompt</span>
              <textarea
                className="text-input"
                value={systemPrompt}
                onChange={(event) => setSystemPrompt(event.target.value)}
                placeholder="Instructions that guide the assistant…"
                spellCheck={false}
              />
            </label>
            <label>
              <span className="field-label">User message</span>
              <textarea
                className="text-input"
                value={userMessage}
                onChange={(event) => setUserMessage(event.target.value)}
                placeholder="What would you like to ask?"
                spellCheck={false}
              />
            </label>
          </div>
        )}

        <p className="helper mt-3">
          Spaces are shown as ·, newlines as ↵ and tabs as ⇥. Hover over a token to see its
          zero-based index and token ID.
        </p>
      </section>

      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="eyebrow">Side-by-side comparison</p>
          <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white">Tokenizer results</h2>
        </div>
        <p className="text-xs text-slate-500">Tokenizer assets are loaded on demand and cached by the browser.</p>
      </div>

      <section className="model-grid" aria-live="polite">
        <ModelCard
          name="OpenAI · GPT-4o"
          subtitle="js-tiktoken · o200k_base"
          result={openAIResult}
          countNote={mode === "raw" ? "Raw text token count" : "Rendered ChatML token count"}
        />
        <ModelCard
          name="Meta · Llama 3.2"
          subtitle={MODEL_IDS.llama}
          result={llamaResult}
          countNote={mode === "raw" ? "Raw text token count" : "Model chat-template token count"}
        />
        <ModelCard
          name="Alibaba · Qwen 2.5"
          subtitle={MODEL_IDS.qwen}
          result={qwenResult}
          countNote={mode === "raw" ? "Raw text token count" : "Model chat-template token count"}
        />
      </section>

      {mode === "chat" && (
        <aside className="notice">
          GPT-4o note: its public tokenizer encoding does not expose OpenAI&apos;s complete private
          chat-request serializer. The GPT-4o panel uses a ChatML-style message skeleton for
          learning; it is not an exact API usage or billing estimate. Llama and Qwen use the
          chat templates published with their tokenizer configurations.
        </aside>
      )}

      <footer className="footer-note">
        Privacy: text is tokenized locally in this browser. The first load downloads public
        tokenizer files from Hugging Face; model weights are not downloaded and no inference API
        is called. An internet connection is required for the first tokenizer download.
      </footer>
    </main>
  );
}
