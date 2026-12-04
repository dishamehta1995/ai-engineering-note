# Progress Dashboard

Static dashboard at [index.html](index.html). Deploy this folder as the Vercel project root; no build step is needed.

## Sync options
- Local mode saves progress in this browser only.
- Cross-device GitHub sync can use a fine-grained PAT restricted to this repo with Contents: Read and write permission. The token is stored in sessionStorage for the browser session, never in the repo.
- A static client-side app cannot keep a write token secret from the browser user/extensions. Use only on trusted devices. For stronger security, put GitHub writes behind an authenticated Vercel Function and keep the token in server-side environment variables.

The repository is public: anything committed to progress JSON is public. Avoid personal/private reflections and employer-confidential details.
