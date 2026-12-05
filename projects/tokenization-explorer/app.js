import { encode, decode } from "https://unpkg.com/gpt-tokenizer/esm/main.js";

const elements = {
  input: document.querySelector("#input-text"),
  model: document.querySelector("#model"),
  tokenizeButton: document.querySelector("#tokenize-button"),
  clearButton: document.querySelector("#clear-button"),
  characterCount: document.querySelector("#character-count"),
  status: document.querySelector("#status"),
  results: document.querySelector("#results"),
  tokenCount: document.querySelector("#token-count"),
  resultCharacterCount: document.querySelector("#result-character-count"),
  tokenList: document.querySelector("#token-list"),
  tokenIds: document.querySelector("#token-ids"),
};

const updateCharacterCount = () => {
  const count = elements.input.value.length;
  elements.characterCount.textContent = `${count} characters`;
};

const setStatus = (message, state = "info") => {
  elements.status.textContent = message;
  elements.status.dataset.state = state;
};

const renderTokens = (tokenIds) => {
  const fragment = document.createDocumentFragment();

  tokenIds.forEach((tokenId) => {
    const item = document.createElement("li");
    item.className = "token-chip";

    const tokenText = document.createElement("span");
    tokenText.className = "token-chip__text";
    tokenText.textContent = decode([tokenId]);

    const id = document.createElement("span");
    id.className = "token-chip__id";
    id.textContent = `ID: ${tokenId}`;

    item.append(tokenText, id);
    fragment.append(item);
  });

  elements.tokenList.replaceChildren(fragment);
};

const tokenizeInput = () => {
  const text = elements.input.value;

  if (!text.trim()) {
    elements.results.hidden = true;
    setStatus("Enter some text before tokenizing.", "error");
    return;
  }

  try {
    // The initial model option uses the package's default o200k_base encoding.
    const tokenIds = encode(text);

    elements.tokenCount.textContent = tokenIds.length;
    elements.resultCharacterCount.textContent = text.length;
    elements.tokenIds.textContent = JSON.stringify(tokenIds, null, 2);

    renderTokens(tokenIds);

    elements.results.hidden = false;
    setStatus("Tokenization complete.");
  } catch (error) {
    elements.results.hidden = true;
    setStatus("Unable to tokenize this input. Please try again.", "error");
    console.error("Tokenization failed:", error);
  }
};

const clearInput = () => {
  elements.input.value = "";
  elements.results.hidden = true;
  elements.tokenList.replaceChildren();
  elements.tokenIds.textContent = "";
  updateCharacterCount();
  setStatus("Enter some text to get started.");
  elements.input.focus();
};

elements.input.addEventListener("input", updateCharacterCount);
elements.tokenizeButton.addEventListener("click", tokenizeInput);
elements.clearButton.addEventListener("click", clearInput);

updateCharacterCount();
