# Scheduled Results to Telegram (`vt-schedule-telegram`)

A local DeepSeek Harness bundle that adds **Settings → Telegram**. It sends the text result of a turn started by an Automation/Schedule task to one or more Telegram bots, and lets you resend a task's latest result from the same page.

## Use

1. Open **Settings → Telegram**.
2. Add a bot with its **name**, **bot token** (from `@BotFather`), and **Chat ID**. The chat must already be able to receive messages from the bot; open the bot in Telegram and send `/start` first.
3. Press **Test & send message** on the bot row to verify the token and chat.
4. Automation tasks appear in the same page with a **Send latest result** button. Results also send automatically when a scheduled run finishes.

Every saved bot receives every result. Up to 20 bots are supported. Results up to Telegram's message limit render Markdown headings, bold, italic and links as Telegram HTML. Longer results are split into multiple plain-text messages. Messages are outbound only; there is no Telegram-to-DSH input.

## Data and security

- Bot tokens are kept in one Host credential record (`schedule-telegram/bots`) and are never returned to the browser or written to logs.
- The settings routes are under `/__dsh/schedule-telegram` behind DSH's normal authenticated web server; they are not public endpoints.
- State-changing requests are same-origin `POST` with a JSON body and content type, so cross-site forms cannot trigger a bot test or resend.
- Editing a bot with the token field blank keeps the existing token.
- The result is read from the session log of the task's latest delivery; only the final assistant text of that scheduled turn is sent.
- A scheduled turn is associated with Automation through the reminder framing in the schedule-delivered user message.

## Verification

```bash
node plugins/schedule-telegram/check.mjs
pnpm --dir plugins/schedule-telegram build
```

The check script mocks the Telegram API and runs the Host operations end to end (store, send, automatic delivery, manual resend, validation, and message splitting).
