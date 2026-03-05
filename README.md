# Telegram Bot + Web App Starter

This is a **starter template** for building your own Telegram bot with a React Web App.

It’s a **template repo**: click "Use this template" to create your own repo.

---

## Features

- Telegram bot backend (Python)
- React Web App frontend for Telegram Web Apps
- Easy setup and run locally
- Clear instructions for beginners

---

## Getting Started

### 1. Create your Telegram bot

- Talk to [@BotFather](https://t.me/BotFather) and get your bot token
- Save it in `backend/.env`:

BOT_TOKEN=your_telegram_bot_token

### 2. 🐍 Setting up Python Virtual Environment

This project uses a Python virtual environment (`venv`) to isolate dependencies for the Telegram bot. Follow the instructions below for your platform.

---

### 1️⃣ macOS / Linux

1. **Open a terminal** and navigate to the backend folder:

```bash
cd /path/to/backend

# Create a virtual environment (if not already created):
python3 -m venv .venv

# This creates a .venv folder in your backend directory.

# Activate the virtual environment:
source .venv/bin/activate

# Your shell prompt should now show (.venv) at the beginning.

# Install dependencies:
pip install -r requirements.txt

# Run the Telegram bot:
python bot.py

# Deactivate the environment (when done):
deactivate
```

### 2️⃣ Windows (PowerShell)

Open PowerShell and navigate to the backend folder:

```bash
cd C:\path\to\backend

# Create a virtual environment (if not already created):
python -m venv .venv

# Activate the virtual environment:
.\.venv\Scripts\Activate.ps1

# Your prompt should now show (.venv) at the beginning.

# Install dependencies:
pip install -r requirements.txt

# Run the Telegram bot:
python bot.py

# Deactivate the environment (when done):
deactivate
```

### 3. Run the bot

```bash
cd backend
pip install -r requirements.txt
python bot.py
```

### 4. Run the web app

```bash
cd web
npm install
npm start
```

### 5. Connect Web App to Telegram

- Use Telegram Web App documentation
- Embed your React frontend as a Web App in your bot

### 6. Next Steps

Next Steps

- Fill out the workshop form: https://forms.gle/Y3NrAUipUQB1ZK976
- Play around and dive into learning/building
- Have Fun!

### Extra

If you wish to run both the bot and the front-end in a single script, you can use `startup.sh` (mac only)

In the root level, run,

```bash
./startup.sh
```
