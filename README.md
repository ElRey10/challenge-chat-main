# AI Chat Interface with Thread Branching

An intelligent chat interface that allows users to branch conversations into focused threads and interconnect them for deeper insights.

## 🚀 Features

- **Base Chat**: Natural conversations with full context memory
- **Thread Branching**: Highlight any text to create focused discussion threads
- **Thread Interconnection**: Connect related threads for integrated conversations
- **AI-Powered Summaries**: Meaningful combined insights from thread connections
- **Persistent Storage**: MongoDB Atlas backend with full conversation history

## 🏗️ Architecture

- **Backend**: n8n workflow automation with MongoDB Atlas
- **AI Models**: Trimble Model Gateway (Gemini 2.5 Flash)
- **Frontend**: Modern web interface (in development)
- **CORS Proxy**: Node.js Express server for local development

## 📁 Project Structure

```
challenge-chat/
├── workflows/
│   └── final-mongo-works.json    # Complete n8n workflow
├── ui-example/
│   ├── index.html                # Current basic UI
│   ├── proxy-server.js           # CORS proxy server
│   └── start.sh                  # Quick startup script
├── docs/
│   ├── idea.md                   # Original project specification
│   ├── project-status.md         # Current progress and roadmap
│   ├── setup-mongodb-atlas.md   # Database setup guide
│   └── test-webhook-data.md      # API testing commands
└── README.md                     # This file
```

## 🎯 Current Status

### ✅ Completed (Backend)
- **Base Chat**: Full conversation memory and context
- **Thread Creation**: From highlighted text with metadata
- **Thread Messaging**: Focused conversations with pinned context
- **Thread Interconnection**: Enhanced with full conversation history integration
- **AI Summaries**: Meaningful combined insights from connected threads

### 🚧 In Progress (Frontend)
- Modern chat interface design
- Text selection and thread creation UI
- Thread interconnection interface
- Responsive design and UX polish

## 🚀 Quick Start

### Prerequisites
- n8n account (cloud or self-hosted)
- MongoDB Atlas account (free tier)
- Node.js (for local development)

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd challenge-chat
   ```

2. **Import the n8n workflow**
   - Import `workflows/final-mongo-works.json` into your n8n instance
   - Configure MongoDB Atlas credentials (see `docs/setup-mongodb-atlas.md`)
   - Configure Trimble Model Gateway credentials

3. **Run the UI (for testing)**
   ```bash
   cd ui-example
   chmod +x start.sh
   ./start.sh
   ```

4. **Update the webhook URL**
   - Update the webhook URL in `proxy-server.js` to match your n8n instance

## 📚 API Endpoints

The n8n workflow provides these endpoints:

### Chat Message
```bash
POST /:operation
{
  "_operation": "chat.message",
  "conversationId": "c_123",
  "message": "Your message here"
}
```

### Create Thread
```bash
POST /:operation
{
  "_operation": "thread.create",
  "conversationId": "c_123",
  "selectedText": "highlighted text",
  "title": "Thread title"
}
```

### Thread Message
```bash
POST /:operation
{
  "_operation": "thread.message",
  "threadId": "thread_id_here",
  "message": "Your message here"
}
```

### Connect Threads
```bash
POST /:operation
{
  "_operation": "threads.connect",
  "threadId1": "first_thread_id",
  "threadId2": "second_thread_id"
}
```

## 🛠️ Development

### Tech Stack
- **Workflow Engine**: n8n
- **Database**: MongoDB Atlas
- **AI Models**: Trimble Model Gateway (Gemini)
- **Frontend**: HTML/CSS/JavaScript (React planned)
- **Proxy**: Node.js Express

### Key Collections
- `conversations`: All chat messages with thread linking
- `threads`: Thread metadata and summaries
- `connections`: Thread interconnection records

## 📖 Documentation

- **[Project Status](docs/project-status.md)**: Detailed progress and roadmap
- **[Original Idea](docs/idea.md)**: Complete project specification
- **[MongoDB Setup](docs/setup-mongodb-atlas.md)**: Database configuration guide
- **[API Testing](docs/test-webhook-data.md)**: curl commands for all endpoints

## 🎯 Next Steps

1. **Enhanced UI Development**: Modern React-based interface
2. **Text Selection UX**: Intuitive thread creation workflow
3. **Thread Management**: Visual thread organization and navigation
4. **Mobile Optimization**: Responsive design for all devices

## 🤝 Contributing

This project is in active development. Feel free to:
- Report issues
- Suggest features
- Submit pull requests
- Improve documentation

## 📄 License

MIT License - feel free to use this project as inspiration for your own AI chat interfaces!

---

**Built with ❤️ using n8n, MongoDB, and AI**