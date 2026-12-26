# AI Coding Assistant (Jarvis)

An AI-powered coding assistant that helps beginners generate code, understand programming concepts, and detect coding errors, featuring Hindi and Indian English voice support.

## Features
- **Code Generation & Debugging:** Generates code snippets and detects errors using a local AI model.
- **Voice Support:** Supports Hindi and Indian English voice interaction.
- **Clean Web Interface:** Built with HTML, CSS, JavaScript, and a FastAPI backend.

## Prerequisites
1. Install [Ollama](https://ollama.com) on your system.
2. Download and run the required coding model:
   ```bash
   ollama run qwen2.5-coder:3b
   ```

## Installation & Setup
1. Clone this repository:
   ```bash
   git clone https://github.com
   cd AI-Coding-Assistant
   ```
2. Install the required Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the FastAPI server:
   ```bash
   uvicorn app:app --reload
   ```
4. Open `index.html` in your web browser to start using the assistant.
