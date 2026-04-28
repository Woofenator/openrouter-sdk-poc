# Proof of concept code for OpenRouter SDK Unhandled Rejections

OpenRouter SDK causes an unhandled rejection when trying to abort parallel requests.
This repository is a proof of concept for this bug

## How to use

1. create a .env
2. add openrouter key under `OPENROUTER_API_KEY`
3. Run either script in package.json to see the unhandled rejections

## Expected outcome

All parallel requests get aborted within 1000ms with a DOMException that gets neatly caught by the `try...catch` block.

## Actual outcome

Parallel requests get aborted, but an unhandled rejection is also raised, which, depending on implementation, causes the node process to quit
