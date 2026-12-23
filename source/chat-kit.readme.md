# Chat Kit

Contextual chat management for SillyTavern 1.20+. Nothing is added to the message input bar.

## Installation

Open **Extensions → Install extension**, enter the URL below, and reload SillyTavern.

```text
https://github.com/AmbasaS2/chat-kit
```

## Quick start

- **Desktop:** right-click an unselected message. **Mobile:** long-press the message header or margin; normal long-press on message text remains available for native text selection.
- Select a single phrase inside a message to reveal the pencil. When Phrase Desk's selection button is shown, the pencil sits alongside it rather than adding another toolbar.
- Open **Extensions → Chat Kit** for feature toggles, capture aliases, connection settings and the interactive practice panel.

## Tools

| Tool | Behavior |
|---|---|
| Keep current swipe | Deletes other swipes of that message via native swipe deletion after confirmation. |
| Delete this message | Deletes only the selected message; a target check prevents stale edits. |
| Delete through latest | Confirms the number of messages and deletes from latest through the selected message, inclusive. |
| Hide / unhide | Excludes or restores the selected message in the prompt via SillyTavern’s native hide API. |
| Jump | Go to the first, middle, latest or a specified message index. |
| Edit selected text | Replaces only a verified source span. Existing markup must remain intact. |
| Capture alias | Changes visible message text and author names only. Off by default; resets on chat change or reload. |
| Refresh | Confirms before reloading the page. |

### Phrase Desk

Chat Kit can read a complete, verified canonical translation record from Phrase Desk and resolve a translated selection to its original unit or sentence. Partial or ambiguous alignments are refused; select a longer phrase or display the original.

The editor changes the original and the active swipe through the usual SillyTavern message events. Phrase Desk 1.6.67 or later enables manual original/translated pair edits for a verified single translation unit. If no bridge is installed or if a paired edit cannot be validated, edit the original and optionally request retranslation. No API request is performed automatically by Chat Kit; using the explicitly selected retranslation option invokes Phrase Desk.

### Connection settings

Open the **Connection settings** section and press **Load** to populate saved connection profiles, models and available presets. Model changes use the corresponding saved API configuration. Preset changes preserve the previous connection where supported. Applying a connection profile intentionally applies its configuration. Create and apply your own sampling presets. The optional Quick Reply profile variable accepts a global variable name, if a Quick Reply set reads one.

### Privacy and performance

Chat Kit uses the local SillyTavern chat, extension settings and existing command interfaces. Nothing is uploaded by Chat Kit. Capture aliases affect the DOM only (including copied visible text while enabled); they are not a security or redaction boundary. Disable alias mode before editing. Chat Kit uses delegated events and a short selection debounce, not continuous chat scanning, polling, or a MutationObserver. It does not rewrite other extensions' toolbar layouts.

The interactive practice panel uses fictional data and cannot change your chat. A standalone demo is in [docs/demo.html](docs/demo.html).


# 한국어

Chat Kit 사용설명서
