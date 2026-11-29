# CareerFit Resume Builder (Frontend)

AI-powered resume and job matching platform. Upload your resume, get a fit score for each job, identify skill gaps, and receive suggestions to improve your profile.

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4
- React Router
- Axios
- lucide-react

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/nandinikulshrestha/Career-fit.gitcd
```

### 2. Navigate to frontend

```bash
cd Career-fit/frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Copy `.env.example` to `.env` and configure your backend URL.

```bash
cp .env.example .env
```

Set your backend URL:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Application Routes

| Path | Page | Access |
|---|---|---|
| `/` | Landing Page | Public |
| `/login` | Log In | Public |
| `/signup` | Sign Up | Public |
| `/upload` | Upload Resume | Logged In |
| `/dashboard