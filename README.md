# deutsch-trainer

	•	id
	•	内部用
	•	SRS / localStorage / 主キー
	•	sid
	•	表示専用
	•	string
	•	一応ユニーク
	•	将来変更しても SRS に影響しない

## Quiz / icon (2026-12-24)

- Quiz tab in the header: 10 questions, half meaning 4-choice and
  half example cloze (cloze only when the headword or an inflected
  form appears verbatim in the German example). Scopes: all /
  learning ("still learning" status) / bookmarks / level
  (A1–C2, range levels such as B2-C1 count for both). Score
  history: localStorage `deutsch_trainer_quiz_history_v3`.
  Learning status is only changed by the buttons in the feedback,
  never automatically. UI language (ja/de) applies to the quiz too.
- Icons in `icons/` are SVG wrappers embedding a JPEG of the
  stained-glass artwork (180/192/512), wired in `index.html` and
  `manifest.webmanifest`. Real PNG files cannot be pushed through
  the current GitHub MCP tools: `create_or_update_file` stores the
  content as text, so base64 PNG content lands in the repo as
  base64 text (verified by magic bytes 2026-12-24, then removed).
  If a real PNG apple-touch-icon is wanted, push
  `icons/apple-touch-icon.png` (180x180) with a normal git client
  and point the link/manifest at it.
- Service worker cache: `dt-trainer-v6`.
