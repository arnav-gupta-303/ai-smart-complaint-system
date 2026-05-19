# AI Smart Complaint Management System

A production-ready MERN Stack application that integrates AI (via OpenAI/OpenRouter API) to analyze, categorize, and prioritize civic complaints automatically.

## Features
- **User Authentication**: JWT-based secure signup and login.
- **Role-Based Access**: User and Admin roles.
- **AI Integration**: Automatically analyzes complaints using AI to detect priority, suggest the handling department, summarize the issue, and generate an auto-response.
- **Dashboard**: Real-time status overview with charts (Chart.js).
- **Complaint Tracking**: Users can view, search by location, and filter their complaints by category.
- **Admin Dashboard**: Admins have a system-wide overview to update statuses and delete entries.
- **Responsive UI**: Built with React, Vite, and clean vanilla CSS.

## Tech Stack
- **Frontend**: React, Vite, React Router DOM, Axios, Chart.js, Lucide React, normal CSS (no Tailwind).
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, Express Validator.
- **AI API**: OpenAI API (Configurable to OpenRouter or custom endpoint like `openai/gpt-oss-120b:free`).

## Installation & Setup

1. **Clone the repository** (if applicable) or navigate to the project directory.

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` folder based on `.env.example`:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   AI_API_KEY=your_openai_or_openrouter_api_key
   AI_BASE_URL=https://openrouter.ai/api/v1 # Optional: Only if using OpenRouter
   ```
   Start the backend:
   ```bash
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```
   Create a `.env` file in the `frontend` folder based on `.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
   Start the frontend:
   ```bash
   npm run dev
   ```

## API Endpoints
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/signup` | Register new user | Public |
| POST | `/api/auth/login` | Authenticate user | Public |
| GET | `/api/complaints` | Get all complaints | Private |
| POST | `/api/complaints` | Add new complaint | Private |
| GET | `/api/complaints/:id` | Get specific complaint | Private |
| PUT | `/api/complaints/:id` | Update status | Private (Admin) |
| GET | `/api/complaints/search?location=...` | Search by location | Private |
| GET | `/api/complaints/filter?category=...` | Filter by category | Private |
| POST | `/api/ai/analyze` | Direct AI analysis | Private |

## Deployment Steps (Render)
This project is configured to be deployed on Render using the included `render.yaml`.
1. Push this code to a GitHub repository.
2. Go to [Render Dashboard](https://dashboard.render.com).
3. Click **New +** > **Blueprint**.
4. Connect your GitHub repo.
5. Render will detect the `render.yaml` and provision a Node.js Web Service for the backend and a Static Site for the frontend.
6. Fill in the required environment variables (`MONGODB_URI`, `JWT_SECRET`, `AI_API_KEY`) in the Render dashboard during deployment.
