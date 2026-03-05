#!/bin/bash

# 1️⃣ Navigate to your backend folder
cd backend || exit

# 2️⃣ Activate the Python virtual environment
source .venv/bin/activate

# 3️⃣ Run the Python Telegram bot in the background
#    Use '&' to run it in parallel
python bot.py &

# 4️⃣ Navigate to your React frontend
cd ../web || exit

# 5️⃣ Install dependencies (optional, only first time)
# npm install

# 6️⃣ Start React in development mode
npm run dev

# Optional: wait for all background jobs to finish
wait