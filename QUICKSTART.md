# Quick Start Guide

Get up and running with the OpenAI Fine-Tuning Platform in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- Python 3.11+ installed
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Step 1: Clone and Navigate

```bash
git clone https://github.com/yourusername/ai-fine-tune-model.git
cd ai-fine-tune-model
```

## Step 2: Start Backend (Terminal 1)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
echo "CORS_ORIGINS=http://localhost:5173" > .env
uvicorn app.main:app --reload
```

✅ Backend running at `http://localhost:8000`

## Step 3: Start Frontend (Terminal 2)

```bash
cd frontend
npm install
echo "VITE_API_URL=http://localhost:8000" > .env
npm run dev
```

✅ Frontend running at `http://localhost:5173`

## Step 4: Open Browser

Navigate to `http://localhost:5173`

## Step 5: Enter API Key

Enter your OpenAI API key on the landing page.

🎉 You're ready to fine-tune models!

## What's Next?

1. **Generate Data**: Click "Generate Data" tab → Enter context → Generate
2. **Validate**: Switch to "Upload & Validate" → Validate your data
3. **Upload**: Click "Upload to OpenAI" → Save the file ID
4. **Fine-Tune**: Go to "Fine-Tuning Jobs" → Create job → Select file
5. **Monitor**: Watch job progress (polls every 30 seconds)
6. **Chat**: Test your model in the "Chat" tab!

## Need Help?

- Check [README.md](README.md) for full documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Open an issue on GitHub for support

Happy fine-tuning! 🚀
