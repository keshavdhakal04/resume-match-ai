# ResumeMatch AI

A production-ready AI-powered SaaS web app that tailors resumes and generates cover letters from any job description, complete with a detailed Match Score breakdown.

![ResumeMatch AI](https://img.shields.io/badge/Built%20With-React%20%2B%20Supabase%20%2B%20NVIDIA%20AI-6c63ff?style=for-the-badge)

## Live Demo

[View the live app](https://your-deployed-url.vercel.app)

## Features

- Secure authentication with Supabase Auth.
- Save a base resume once and reuse it across projects.
- Choose between professional templates: Harvard, Modern, or Minimal.
- Paste any job description to generate a tailored resume.
- Generate a matching cover letter using NVIDIA NIM.
- Get a Match Score breakdown for Skills, Keywords, and Experience.
- Refine output with quick actions and custom prompts.
- Manage saved projects in a clean dashboard.
- Fully responsive across mobile, tablet, and desktop.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18 + Vite |
| Routing | React Router v6 |
| Backend & Auth | Supabase (PostgreSQL + Auth) |
| AI Engine | NVIDIA NIM API (Llama 3.3 70B Instruct) |
| Styling | CSS3 Custom Properties |
| Deployment | Vercel |

```plaintext
src/
├── components/
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   ├── ResumePreview.jsx
│   └── Toast.jsx
├── hooks/
│   └── useAuth.jsx
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Profile.jsx
│   ├── NewProject.jsx
│   ├── Results.jsx
│   └── Dashboard.jsx
├── services/
│   ├── supabase.js
│   ├── ai.js
│   └── profile.js
└── styles
```

## Database Schema

### profiles

| Column | Type | Description |
| --- | --- | --- |
| id | uuid | Primary key; references `auth.users` |
| original_resume | text | User’s base resume content |
| template_preference | text | `harvard`, `modern`, or `minimal` |
| updated_at | timestamp with time zone | Last profile update |

### projects

| Column | Type | Description |
| --- | --- | --- |
| id | uuid | Primary key |
| user_id | uuid | References `auth.users` |
| job_description | text | Original job posting text |
| tailored_resume | text | AI-optimized resume content |
| cover_letter | text | AI-generated cover letter |
| score | jsonb | `{ total, skills, keywords, experience }` |
| created_at | timestamp with time zone | Project creation time |

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/keshavdhakal04/resumematch-ai.git
cd resumematch-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_NVIDIA_API_KEY=your_nvidia_api_key
```

### 4. Create Supabase tables

Run the following SQL in the Supabase SQL Editor:

```sql
create table profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  original_resume text,
  template_preference text default 'harvard',
  updated_at timestamp with time zone default now()
);

create table projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  job_description text,
  tailored_resume text,
  cover_letter text,
  score jsonb,
  created_at timestamp with time zone default now()
);

alter table profiles enable row level security;
alter table projects enable row level security;

create policy "Users can view own profile"
on profiles for select
using (auth.uid() = id);

create policy "Users can insert own profile"
on profiles for insert
with check (auth.uid() = id);

create policy "Users can update own profile"
on profiles for update
using (auth.uid() = id);

create policy "Users can view own projects"
on projects for select
using (auth.uid() = user_id);

create policy "Users can insert own projects"
on projects for insert
with check (auth.uid() = user_id);

create policy "Users can delete own projects"
on projects for delete
using (auth.uid() = user_id);
```

### 5. Start the app

```bash
npm run dev
```

## Deployment

The app is ready to deploy on Vercel.

1. Connect your GitHub repository to Vercel.
2. Add the environment variables in the Vercel dashboard.
3. Deploy the project.

## Roadmap

- PDF export with custom CSS formatting.
- LinkedIn job description auto-import via Chrome Extension.
- Support for multiple base resume versions.
- GPT-4o integration as an alternative AI model.
- Built-in email job application tracker.

## Author

**Keshav Dhakal**

- Portfolio: [keshavdhakal.great-site.net](https://keshavdhakal.great-site.net)
- GitHub: [@keshavdhakal04](https://github.com/keshavdhakal04)
- Email: [keshavdhakal04@gmail.com](mailto:keshavdhakal04@gmail.com)

## License

MIT License. Free to use and modify for personal and professional projects.
