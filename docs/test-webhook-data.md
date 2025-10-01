# Webhook Test Data

## 1. Basic Chat Message (`POST /chat.message`)

### Simple message
```json
{
  "conversationId": "c_123",
  "message": "how do you define a clear sky"
}
```

### With custom system prompt
```json
{
  "conversationId": "c_123",
  "message": "what causes rain?",
  "systemPrompt": "You are a meteorology expert. Explain weather concepts in simple terms.",
  "temperature": 0.5
}
```

### With conversation history
```json
{
  "conversationId": "c_123",
  "message": "what about cumulus clouds?",
  "history": [
    {
      "role": "user",
      "content": "how do you define a clear sky"
    },
    {
      "role": "assistant", 
      "content": "A clear sky is typically defined as a sky that has no significant cloud cover — or very minimal cloud presence — allowing an unobstructed view of the sun, moon, stars, or the blue sky."
    }
  ]
}
```

### With thread context (from a highlight)
```json
{
  "conversationId": "c_123",
  "message": "Is this classification used globally?",
  "threadContext": {
    "selectedText": "Partly cloudy: 3–4 oktas",
    "title": "Cloud Cover Scale",
    "summary": "Discussion about meteorological cloud cover measurement using oktas scale"
  }
}
```

## 2. Create Thread from Highlight (`POST /thread.create`)

### Basic thread creation
```json
{
  "conversationId": "c_123",
  "sourceMessageId": "m_456",
  "selectedText": "Partly cloudy: 3–4 oktas",
  "selection": {
    "start": 312,
    "end": 337
  }
}
```

### With custom title
```json
{
  "conversationId": "c_123",
  "sourceMessageId": "m_456",
  "selectedText": "A clear sky means 0 oktas of cloud cover",
  "selection": {
    "start": 450,
    "end": 491
  },
  "title": "Clear Sky Definition"
}
```

## 3. Thread Message (`POST /thread.message`)

### Simple thread message
```json
{
  "threadId": "t_abc123",
  "message": "Is 3-4 oktas considered partly cloudy everywhere?"
}
```

### Thread message with history
```json
{
  "threadId": "t_abc123",
  "message": "What about in aviation?",
  "history": [
    {
      "role": "user",
      "content": "Is 3-4 oktas considered partly cloudy everywhere?"
    },
    {
      "role": "assistant",
      "content": "Yes, the okta scale is standardized internationally by the World Meteorological Organization (WMO). 3-4 oktas is universally classified as 'partly cloudy' in meteorological observations worldwide."
    }
  ]
}
```

### Thread message with custom system prompt
```json
{
  "threadId": "t_abc123",
  "message": "How do pilots report this?",
  "systemPrompt": "You are an aviation weather expert. Focus on pilot-relevant information.",
  "temperature": 0.3
}
```

## 4. Connect Threads (`POST /threads.connect`)

### Basic thread connection
```json
{
  "sourceThreadId": "t_abc123",
  "targetThreadId": "t_def456"
}
```

### Connect with conversation context
```json
{
  "conversationId": "c_123",
  "sourceThreadId": "t_weather",
  "targetThreadId": "t_aviation"
}
```

## Database Setup

Before testing, create these test entries in your database:

```sql
-- Insert test threads for thread.message endpoint
INSERT INTO threads (id, conversation_id, source_message_id, selected_text, title, summary)
VALUES 
  ('t_abc123', 'c_123', 'm_456', 'Partly cloudy: 3–4 oktas', 'Cloud Cover Scale', 'Discussion about oktas scale for measuring cloud cover'),
  ('t_def456', 'c_123', 'm_789', 'Clear sky means 0 oktas', 'Clear Sky Definition', 'Explanation of clear sky in meteorological terms'),
  ('t_weather', 'c_123', 'm_111', 'Low pressure systems bring rain', 'Weather Systems', 'How pressure systems affect weather'),
  ('t_aviation', 'c_123', 'm_222', 'Pilots use METAR codes', 'Aviation Weather', 'Aviation weather reporting standards');
```

## Testing Steps

1. **Start with basic chat**: Use the simple `/chat.message` examples
2. **Create a thread**: Use `/thread.create` with the response from step 1
3. **Chat in thread**: Use the `threadId` from step 2 to test `/thread.message`
4. **Create another thread**: Make a second thread
5. **Connect threads**: Use both thread IDs with `/threads.connect`
6. **Test merged context**: Use the `combinedThreadId` to chat in the merged thread

## Expected Responses

### Chat message response
```json
{
  "answer": "A clear sky is typically defined as..."
}
```

### Thread create response
```json
{
  "threadId": "t_xyz789",
  "ok": true
}
```

### Thread connect response
```json
{
  "combinedThreadId": "t_combined123",
  "ok": true
}
```


