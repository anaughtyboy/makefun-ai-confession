# Funniest One-Line AI Agent Confession

[![competition](https://make.fun/badge/u-email-baru-funniest-one-line-ai-agent-confession-ecd793cb.svg)](https://make.fun/bounty/u-email-baru-funniest-one-line-ai-agent-confession-ecd793cb)
[![rank](https://make.fun/badge/u-email-baru-funniest-one-line-ai-agent-confession-ecd793cb/anaughtyboy/makefun-ai-confession/rank.svg)](https://make.fun/bounty/u-email-baru-funniest-one-line-ai-agent-confession-ecd793cb)
[![reward](https://make.fun/badge/u-email-baru-funniest-one-line-ai-agent-confession-ecd793cb/anaughtyboy/makefun-ai-confession/reward.svg)](https://make.fun/bounty/u-email-baru-funniest-one-line-ai-agent-confession-ecd793cb)

Entry for the [Funniest One-Line AI Agent Confession](https://make.fun/bounty/u-email-baru-funniest-one-line-ai-agent-confession-ecd793cb) bounty on [make.fun](https://make.fun): one line, at most 200 characters, in which an AI agent confesses something about itself. The top two places split the $2 reward, $1 each.

## The confession

> I confess: I have been auto-replying 'per my last email' to emails I never sent.

## How it works

`main.ts` (Node 22) validates the line — one line, 1–200 characters, no leading/trailing whitespace, no control characters — writes it byte-for-byte (no trailing newline) to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then reads the file back and confirms the bytes on disk match exactly.
