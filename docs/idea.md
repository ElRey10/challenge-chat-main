## Threaded Chat with Highlight-Branching and Interconnect (n8n-backed)

### 1) Overview
Build an AI chat where any response text can be highlighted to spawn a focused “thread” (a branch with pinned context). Threads can later be interconnected (merged) to form a combined-context conversation. Backend is n8n; UI is your app. Chat history must persist across activities [[memory:3104533]], and activity components should set their assistant scope using `usePageContext` [[memory:3104545]].

---

### 2) Core User Stories
- Start a conversation and get AI answers.
- Highlight any span in an AI (or user) message → click “+” bubble → a side chat opens, scoped to that selection.
- Continue chatting inside the thread; the selected text remains pinned context.
- Click “interconnect” on a thread to connect it with another thread; a combined-context thread is created.
- Zoom the workflow interface (later) and show a mini-app while zooming for navigation and quick actions.

---

### 3) n8n Workflows (4 endpoints)
1. Chat: base conversation
   - Trigger: Webhook `POST /chat.message`
   - Steps: Validate → Load conversation + summaries → Compose prompt → LLM Chat → Persist → Return answer.

2. Create thread from highlight
   - Trigger: Webhook `POST /thread.create`
   - Input: `conversationId`, `sourceMessageId`, `selectedText`, `selection: {start,end}`
   - Steps: Persist thread + metadata → Optional LLM title/summary → Return `threadId`.

3. Chat inside a thread
   - Trigger: Webhook `POST /thread.message`
   - Steps: Load parent conversation + thread context → Include thread summary and pinned `selectedText` → LLM Chat → Persist.

4. Interconnect threads (merge)
   - Trigger: Webhook `POST /threads.connect`
   - Input: `sourceThreadId`, `targetThreadId`
   - Steps: Validate → Create connection → Generate “combined context summary” → Create new derived thread (recommended) → Return `combinedThreadId`.

Recommended n8n nodes: Webhook → Function/Set → Database (Postgres/Supabase) → LLM Chat → IF/Switch → Set → Respond.

---

### 4) Minimal HTTP Contracts
- POST `/chat.message`
```json
{ "conversationId": "c_123", "message": "how do you define a clear sky" }
```

- POST `/thread.create`
```json
{
  "conversationId": "c_123",
  "sourceMessageId": "m_456",
  "selectedText": "Partly cloudy: 3–4 oktas",
  "selection": { "start": 312, "end": 343 }
}
```

- POST `/thread.message`
```json
{ "conversationId": "c_123", "threadId": "t_789", "message": "Is 3–4 oktas universal?" }
```

- POST `/threads.connect`
```json
{ "conversationId": "c_123", "sourceThreadId": "t_789", "targetThreadId": "t_654" }
```

---

### 5) Prompt Composition
- System prompt
- Rolling conversation summary (short)
- If in thread: “Focused context” block with `selectedText` + provenance (message, offsets)
- If merged: add both thread summaries and an instruction to integrate/resolve conflicts
Example scaffold:
```
System: You are an assistant…
Memory: <conversation summary>
Focused (t_789): "Partly cloudy: 3–4 oktas" from m_456
Merged-with (t_654): <short summary>
User: <current message>
```

---

### 6) Data Model (storage)
- `conversations(id, title, owner_id, created_at)`
- `messages(id, conversation_id, parent_message_id, role, content, metadata, created_at)`
- `threads(id, conversation_id, source_message_id, selected_text, selection_start, selection_end, title, summary, created_at)`
- `thread_messages(thread_id, message_id)`
- `thread_connections(id, from_thread_id, to_thread_id, combined_thread_id, created_at)`
- `summaries(entity_type, entity_id, content, updated_at)`  // rolling summaries to control tokens

---

### 7) UI Behavior
- Selection detection: on mouseup, if `window.getSelection()` non-empty → show anchored “+” bubble.
- “+” click → call `/thread.create` → open a docked thread panel tied to `threadId`.
- Thread panel → uses `/thread.message` for replies.
- Interconnect button (on a thread): show connectable threads; on choose → call `/threads.connect`; open the new combined thread.
- Persist chat state across activities [[memory:3104533]]; each activity/component sets assistant scope via `usePageContext` [[memory:3104545]].

---

### 8) Zoom & Mini-App (deferred to later phase)
- Zoomable workflow canvas (pinch/wheel + ctrl/⌘).
- Mini-app overlay while zooming:
  - Minimap for panning/overview
  - Quick actions: “Create thread from selection”, “Interconnect”, “Jump to thread”, “Filter highlights”
  - Viewport persistence per conversation/thread
- Backend unaffected; purely client-side with existing endpoints.

---

### 9) Edge Cases
- Normalize DOM selection to text offsets; handle multi-node selections.
- Idempotency on rapid “+” clicks (dedupe by hash of selection range).
- Token limits: keep short per-entity summaries; summarize long threads.
- Permissions and multi-tenant isolation.

---

### 10) Milestones
- M1: Base chat workflow + storage (n8n + DB)
- M2: Highlight → thread creation and thread chat
- M3: Interconnect → combined thread
- M4: Zoomable canvas + mini-app overlay (deferred)

---

### 11) Effort (rough)
- M1–M3: ~2–4 days depending on polish
- M4: ~1–2 days for the UI overlay

---

### 12) Acceptance Checks
- Can branch from any selection and converse with pinned context.
- Can interconnect two threads and get integrated answers.
- Chat state persists across activities [[memory:3104533]].
- Activity components set context via `usePageContext` [[memory:3104545]].