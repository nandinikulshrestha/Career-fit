# CareerFit Resume Builder (Frontend)

AI-powered resume and job matching. Upload a resume, get a fit score for each job, see skill gaps and suggestions.

**Stack:** React 19, Vite, Tailwind CSS v4, React Router, Axios, lucide-react

## Getting started

```bash
npm install
cp .env.example .env   # set VITE_API_URL to your backend
npm run dev
```

## Routes

| Path         | Page          | Access    |
| ------------ | ------------- | --------- |
| `/`          | Landing page  | Public    |
| `/login`     | Log in        | Public    |
| `/signup`    | Sign up       | Public    |
| `/upload`    | Upload resume | Logged in |
| `/dashboard` | Job matches   | Logged in |

## Backend endpoints expected

- `POST /auth/register` and `POST /auth/login` return `{ token, user }`
- `POST /resume/upload` takes multipart form data, field name `resume`
- Dashboard currently uses sample data from `src/data/mockMatches.js`
