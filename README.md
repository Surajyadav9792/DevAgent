# 🤖 DevAgent — Autonomous AI Software Engineer

An elite, autonomous terminal-based AI software engineering assistant built with **Google Gemini 2.5 Flash** that operates like Cursor, Claude Code, or an advanced developer agent. It can execute local commands, write/modify code, install dependencies, and build software on your machine safely.

## 🧠 What Does This Do?

DevAgent interacts directly with your computer's terminal to perform complete engineering tasks autonomously:
- **Understand** your development goals and projects.
- **Plan** step-by-step software implementations.
- **Inspect** folder structures and read files before making modifications.
- **Execute** shell/terminal commands (like package installation, running servers, testing, directory management).
- **Write and Debug** high-quality production code.

## ⚙️ How It Works

```
        Your Request
             ↓
     DevAgent Thinking
             ↓
   ┌───────────────────┐
   │ Needs to run CMD? │
   └────┬─────────┬────┘
       YES        NO
        ↓          ↓
   Executes cmd   Explain / Answer
   on your OS
        ↓
   Feeds output
   back to Agent
        ↓
   Next iteration
```

## 🛡️ Built-in Safety & Security

To ensure safety, DevAgent is equipped with strict security instructions that block destructive commands, including:
- Filesystem destruction (e.g., `rm -rf /` or recursive deletions).
- System shutdown, reboots, or privilege escalations.
- Drive formatting or partition modification.
- API Key exposure (never shares `.env` credentials in chat).

## 🚀 How to Run

### 1. Install Dependencies
Make sure you have Node.js installed, then run:
```bash
npm install
```

### 2. Set Up API Key
Create a `.env` file in the root directory:
```env
apiKey=YOUR_GEMINI_API_KEY
```
> Get your key from [Google AI Studio](https://aistudio.google.com/apikey)

### 3. Run DevAgent
```bash
node index.js
```

## 📦 Tech Stack

- **Google Gemini 2.5 Flash** — High-speed, powerful LLM.
- **Node.js** — Execution environment.
- **`@google/genai` (v2.4.0)** — Official next-generation Google Gemini SDK.
- **`child_process` & `os`** — Native Node.js modules for executing commands and OS-level platform awareness.
