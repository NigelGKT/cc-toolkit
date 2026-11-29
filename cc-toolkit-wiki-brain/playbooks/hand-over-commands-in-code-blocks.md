---
type: playbook
tags: [communication, commands, markdown, windows]
origin: BBQ Sales Analytics (handing a local app's start command to its owner, 2026)
updated: 2026-11-28
status: stable
---

# Hand commands to a person in code blocks

Every command someone is meant to type or paste goes in a code block.

## What goes wrong otherwise
In ordinary Markdown text, a backslash before punctuation is treated as an escape and disappears.
A Windows relative path starting dot, backslash, dot rendered as two dots together.
The person typed exactly what they saw, the program never started, and the next symptom (browser connection refused) pointed away from the real cause.

## The checklist
1. **Code block for anything typed**, including one-line commands.
2. **One command per line**, with the folder change included if it matters.
3. **Say what success looks like**, so a silent failure is noticed.
4. **A reply style that discourages code blocks needs an explicit exception for commands.**
