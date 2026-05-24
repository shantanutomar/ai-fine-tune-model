# OpenAI Fine-Tuning Platform

A full-stack monorepo application for fine-tuning OpenAI models with an intuitive interface for data generation, validation, training, and deployment.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.11+-blue.svg)
![Node](https://img.shields.io/badge/node-18+-green.svg)

## Features

- **Synthetic Data Generation**: Generate training data using OpenAI GPT-4 based on custom context prompts
- **Data Upload & Validation**: Upload, format, and validate training data in JSONL format
- **Fine-Tuning Management**: Create and monitor fine-tuning jobs with real-time progress tracking (30-second polling)
- **Model Management**: View, test, and manage fine-tuned models (displays last 5 models)
- **Chat Interface**: Test fine-tuned models with an interactive chat interface
- **Dark/Light Mode**: Beautiful gradient-based theme with full dark mode support
- **Secure**: API keys stored in memory only, never persisted or logged

## Demo

### Key Screens

1. **API Key Input**: Secure landing page for API key entry
2. **Data Generation**: AI-powered synthetic training data generator
3. **Upload & Validate**: Drag-and-drop file upload with comprehensive validation
4. **Fine-Tuning Jobs**: Create and monitor training jobs with real-time status
5. **Model Management**: Browse, delete, and manage fine-tuned models
6. **Chat Interface**: Test models with an interactive chat UI

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling with custom gradient theme
- **Vite** for blazing-fast build tooling
- **React Query** for API state management
- **Zustand** for client state management
- **React Hook Form** for form handling
- **React Dropzone** for file uploads
- **Lucide React** for beautiful icons
- **Sonner** for toast notifications

### Backend
- **Python 3.11+**
- **FastAPI** for REST API
- **OpenAI Python SDK** (latest)
- **Pydantic** for data validation
- **uvicorn** for ASGI server
- **python-multipart** for file uploads

## Project Structure

```
ai-fine-tune-model/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApiKeyInput.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── DataGeneration/     # Data generation UI
│   │   │   ├── DataUpload/         # File upload & validation
│   │   │   ├── FineTuning/         # Job management
│   │   │   ├── Models/             # Model management
│   │   │   └── Chat/               # Chat interface
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── store/                  # Zustand stores
│   │   ├── services/               # API client
│   │   ├── types/                  # TypeScript types
│   │   └── App.tsx
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── vercel.json
│
├── backend/
│   ├── app/
│   │   ├── main.py                 # FastAPI app
│   │   ├── models/
│   │   │   └── schemas.py          # Pydantic models
│   │   ├── services/
│   │   │   ├── data_generator.py   # AI data generation
│   │   │   ├── file_service.py     # File operations
│   │   │   ├── fine_tune_service.py # Fine-tuning
│   │   │   ├── model_service.py    # Model management
│   │   │   └── chat_service.py     # Chat completions
│   │   ├── routers/                # API routes
│   │   └── middleware/
│   │       └── auth.py             # API key validation
│   ├── requirements.txt
│   ├── railway.toml
│   └── Procfile
│
├── .gitignore
├── README.md
└── DEPLOYMENT.md
```

## Quick Start

### Prerequisites

- **Node.js 18+** and npm
- **Python 3.11+**
- **OpenAI API Key** ([Get one here](https://platform.openai.com/api-keys))

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-fine-tune-model.git
cd ai-fine-tune-model
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file
echo "CORS_ORIGINS=http://localhost:5173" > .env

# Start the server
uvicorn app.main:app --reload
```

The backend will run on `http://localhost:8000`

API documentation available at: `http://localhost:8000/docs`

### 3. Frontend Setup

```bash
cd frontend
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:8000" > .env

# Start the dev server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Access the Application

Open `http://localhost:5173` in your browser and enter your OpenAI API key to get started!

## Usage Guide

### 1. Generate Training Data

- Navigate to the "Generate Data" tab
- Enter a context prompt (e.g., "Generate Q&A about 1980s movies")
- Choose the number of examples (10-100)
- Select a training format (Chat Completion, Instruction Following, or Q&A)
- Click "Generate Training Data"
- Download as JSON or JSONL

### 2. Upload & Validate

- Switch to "Upload & Validate" tab
- Drag and drop your JSON/JSONL file or paste data directly
- Click "Convert JSON to JSONL" if needed
- Click "Validate Data" to check for errors
- Fix any validation errors
- Click "Upload to OpenAI" to upload the training file

### 3. Create Fine-Tuning Job

- Go to "Fine-Tuning Jobs" tab
- Click "Create Job"
- Select your uploaded training file
- Choose a base model (gpt-4o-mini or gpt-3.5-turbo)
- Set hyperparameters (number of epochs)
- Click "Create Job"
- Monitor progress in real-time (polls every 30 seconds)

### 4. Manage Models

- Navigate to "Models" tab
- View all your fine-tuned models (last 5 displayed)
- Copy model IDs
- Delete models you no longer need

### 5. Test with Chat

- Go to "Chat" tab
- Select a model (base or fine-tuned)
- Adjust temperature for creativity vs. precision
- Start chatting to test your model!

## Environment Variables

### Backend (.env)
```env
CORS_ORIGINS=http://localhost:5173
PORT=8000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions for:
- **Frontend**: Vercel
- **Backend**: Railway

### Quick Deploy

#### Frontend (Vercel)
```bash
cd frontend
npm run build
vercel --prod
```

#### Backend (Railway)
- Connect your GitHub repository to Railway
- Select the `backend` folder as root
- Set `CORS_ORIGINS` environment variable
- Deploy automatically on push to main

## API Endpoints

### Data Generation
- `POST /api/data/generate` - Generate synthetic training data

### File Operations
- `POST /api/files/validate` - Validate training data
- `POST /api/files/convert` - Convert JSON to JSONL
- `POST /api/files/upload` - Upload file to OpenAI
- `GET /api/files/list` - List all files
- `DELETE /api/files/{file_id}` - Delete a file

### Fine-Tuning
- `POST /api/fine-tuning/jobs` - Create fine-tuning job
- `GET /api/fine-tuning/jobs` - List all jobs
- `GET /api/fine-tuning/jobs/{job_id}` - Get job details
- `POST /api/fine-tuning/jobs/{job_id}/cancel` - Cancel a job
- `GET /api/fine-tuning/jobs/{job_id}/events` - List job events

### Models
- `GET /api/models/list` - List all models
- `GET /api/models/fine-tuned` - List fine-tuned models
- `GET /api/models/{model_id}` - Get model details
- `DELETE /api/models/{model_id}` - Delete a model

### Chat
- `POST /api/chat/completions` - Create chat completion

## Security

- **API Keys**: Stored in memory only, never persisted to disk or logs
- **HTTPS**: All communication over HTTPS in production
- **CORS**: Configured for specific domains only
- **Input Validation**: All inputs validated with Pydantic
- **No Logging**: Sensitive data never logged
- **CSP Headers**: Content Security Policy for XSS protection

## Development

### Running Tests

```bash
# Backend tests (when implemented)
cd backend
pytest

# Frontend tests (when implemented)
cd frontend
npm test
```

### Code Quality

```bash
# Frontend linting
cd frontend
npm run lint

# Backend formatting
cd backend
black app/
```

## Troubleshooting

### CORS Errors
- Ensure backend `CORS_ORIGINS` includes frontend URL
- Check for trailing slashes in URLs

### API Connection Failed
- Verify `VITE_API_URL` points to backend
- Check backend is running on correct port
- Test health endpoint: `http://localhost:8000/health`

### File Upload Issues
- Ensure file is valid JSON or JSONL
- Check file size (large files may timeout)
- Validate data format before uploading

### Fine-Tuning Job Stuck
- Check OpenAI dashboard for job status
- Verify training file format
- Check backend logs for errors

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [OpenAI API](https://platform.openai.com/)
- UI components styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)

## Support

For issues and questions:
- Open an issue on GitHub
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for deployment help
- Review OpenAI's [Fine-Tuning Guide](https://platform.openai.com/docs/guides/fine-tuning)

---

**Built with ❤️ for the AI community**
