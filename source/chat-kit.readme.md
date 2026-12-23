# Chat Kit

Contextual message tools for SillyTavern 1.20+. No permanent composer buttons.

## Installation

**Extensions → Install extension**:

```text
https://github.com/AmbasaS2/chat-kit
```

Reload SillyTavern after installing or updating.

## Message menu

Right-click a message on desktop, or long-press the message's header/name or blank margin on mobile. Long-pressing message text remains available for native text selection.

| Action | What it does |
|---|---|
| Clean swipes | Keep the active swipe and delete the others after confirmation, when there are multiple swipes. |
| Hide / unhide | Exclude or restore the selected message in the model prompt. |
| Jump to chat position | Go to the first, middle, latest or a numbered message. |
| Capture alias | Open a compact name/replacement editor and apply or remove the display-only alias. |
| Connection settings | View the current model, preset and connection profile; choose another or adjust sampling. |
| Refresh | Reload after confirmation. |
| Delete this message | Delete the selected message after confirmation. |
| Delete through latest | Delete the selected message and all later messages after confirming the count. |

Deleting chat messages does not delete separate lorebooks or memory records. Back up important chats.

## Edit selected text

Select text within a single message and press the pencil. Phrase Desk 1.6.68 or newer places the pencil together with Aa; Chat Kit also works independently. The editor wraps long text and centers in the visible viewport. Clearing the original field removes only that selected range, including complete inline emphasis. To delete the entire message, use the message menu.

For a translated selection, Chat Kit uses exact source-verified translation units where available. A verified single unit can be edited on both sides with Phrase Desk 1.6.67+. Multiple or partial aligned units show the translation for reference while you edit the original. If a previous translation has no reliable alignment, the same compact editor shows the selected text and the original; select the corresponding source range yourself, then edit it. Chat Kit never guesses a translation's source. Keep existing structural markup. Retranslation is an explicit optional request.

## Connection and aliases

Open **Connection settings** from the message menu. The current values are read on opening; saved choices are read only when opening each list. Model changes use saved API information; preset changes preserve the existing connection where supported. Capture aliases change display text only and reset on chat change or reload. They are not a security or redaction boundary. Quick Reply-specific profile settings belong to the Quick Reply set.

## Settings

The extension tab contains only three switches: context menu, mobile long press, and selection edit button. The interactive guide lives on the [website](https://ambasas2.github.io/en/chat-kit.html) and in [docs/demo.html](docs/demo.html). It uses fictional examples and does not alter real chats.

Local data stays local. Chat Kit uses delegated events and on-demand reads, not continuous polling or observers.

# 한국어

Chat Kit 사용설명서
