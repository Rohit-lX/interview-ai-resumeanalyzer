AI Resume Analyzer & Interview Preparation Platform
An AI-powered full-stack web application that analyzes a candidate's resume or self-description against a target job description and generates a personalized interview-preparation report.

The application is built with React, Vite, Node.js, Express, MongoDB, Redis, and Google's Gemini API.
Features
- User authentication – register, log in, log out, and retrieve the currently authenticated user.
- Resume-based analysis – upload a resume PDF and provide a target job description.
- Self-description input – provide a short profile description as candidate context.
- AI-generated interview report – generate:
  - A job/profile match score.
  - Technical interview questions with the interviewer's intention and suggested answer.
  - Behavioral interview questions with the interviewer's intention and suggested answer.
  - Skill gaps classified by severity (low, medium, or high).
  - A day-wise preparation roadmap.
- Saved reports – store interview reports in MongoDB and retrieve a user's previous reports.
- Tailored resume PDF – generate a job-targeted resume PDF using AI-generated HTML and Puppeteer.
The current backend extracts text from uploaded PDF resumes. The frontend's upload UI advertises PDF or DOCX, but the backend implementation currently uses PDF parsing; use a PDF unless DOCX parsing is added.

Tech Stack
Frontend
- React
- Vite
- React Router
- Axios
- Sass / SCSS
Backend
- Node.js
- Express
- MongoDB with Mongoose
- Redis
- JWT authentication
- Cookie Parser and CORS
- Multer for file uploads
- pdf-parse for PDF text extraction
- Google GenAI SDK (@google/genai)
- Zod and zod-to-json-schema for structured AI output
- Puppeteer for PDF generation
Project Structure

resume-analyzer/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── redis.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── interview.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── file.middleware.js
│   │   ├── models/
│   │   │   ├── blacklist.model.js
│   │   │   ├── interviewReport.model.js
│   │   │   └── user.model.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   ├── services/
│   │   │   └── ai.service.js
│   │   └── app.js
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   └── interview/
│   │   ├── style/
│   │   ├── App.jsx
│   │   ├── app.routes.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── README.md

Prerequisites
Install the following before running the project:
- Node.js (a current LTS release is recommended)
- npm (included with Node.js)
- A MongoDB database, for example MongoDB Atlas
- A Redis database, for example Redis Cloud
- A Google Gemini API key from Google AI Studio
Local Setup
1. Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
Replace the URL with your GitHub repository URL.
2. Configure the backend
cd Backend
npm install
Create a .env file inside the Backend directory:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
REDIS_PASSWORD=your_redis_password
GOOGLE_GENAI_API_KEY=your_google_genai_api_key
The current Redis configuration in Backend/src/config/redis.js contains a Redis hostname and port directly in the source file. Replace those values with the endpoint and port from your own Redis Cloud database before running the backend. Do not commit credentials or private connection details.

The backend also imports the cors package. If it is not installed in your local dependency tree, install it:
npm install cors
The backend development script uses Nodemon through npx. If Nodemon is not available, install it as a development dependency:
npm install --save-dev nodemon
3. Start the backend
From the Backend directory:
npm run dev
The server is configured to listen on:
http://localhost:3000
The backend startup sequence connects to MongoDB and Redis before starting the HTTP server. Both services must be reachable and correctly configured.
4. Configure the frontend
Open a second terminal:
cd Frontend
npm install
The current frontend API services use http://localhost:3000 as the backend base URL. Make sure the backend is running at that address.
5. Start the frontend
From the Frontend directory:
npm run dev
Open the local URL printed by Vite, usually:
http://localhost:5173
Application Routes
Route	Description	Access
/login	Login page	Public
/register	Create an account	Public
/	Create an interview plan and view previous reports	Authenticated
/interview/:interviewId	View a generated interview report	Authenticated
Backend API
The backend API is served from http://localhost:3000.
Authentication
Method	Endpoint	Description	Access
POST	/api/auth/register	Register a user	Public
POST	/api/auth/login	Log in	Public
GET	/api/auth/logout	Log out and invalidate the session token	Public route in current implementation
GET	/api/auth/get-me	Get the current authenticated user	Authenticated
Interview Reports
Method	Endpoint	Description	Access
POST	/api/interview/	Generate an interview report	Authenticated
GET	/api/interview/	Get the current user's reports	Authenticated
GET	/api/interview/report/:interviewId	Get one interview report	Authenticated
POST	/api/interview/resume/pdf/:interviewReportId	Generate and download a tailored resume PDF	Authenticated
The report-generation endpoint accepts multipart form data with jobDescription, selfDescription, and a resume file. The backend currently extracts text from the uploaded PDF and sends the candidate context and job description to the Gemini model.
How It Works
1. A user registers or logs in.
2. The user provides a target job description and candidate information.
3. The backend extracts text from the uploaded PDF resume.
4. The AI service sends the candidate information and job description to Gemini.
5. Gemini returns structured interview-preparation data.
6. The backend saves the generated report in MongoDB.
7. The frontend displays the match score, technical questions, behavioral questions, skill gaps, and preparation roadmap.
8. The user can request a tailored resume PDF.
Available Scripts
Frontend
npm run dev      # Start the Vite development server
npm run build    # Build the production frontend
npm run preview  # Preview the production build
npm run lint     # Run ESLint
Backend
npm run dev      # Start the backend with Nodemon
Environment & Security
- Never commit .env files, API keys, database passwords, JWT secrets, or private connection strings.
- Keep node_modules/ and build output such as dist/ out of Git.
- Create your own local Backend/.env using the variable names shown above.
- Configure your MongoDB Atlas network access and database user permissions appropriately.
- Use a strong, unique JWT secret.
- Do not use production credentials in screenshots, public issues, or example configuration files.
Troubleshooting
Frontend loads but API requests fail
- Confirm the backend is running on port 3000.
- Check MongoDB and Redis connectivity in the backend terminal.
- Confirm the frontend API base URL and backend CORS origin match your local ports.
MongoDB ENOTFOUND or connection errors
- Verify the MongoDB Atlas connection string in Backend/.env.
- Confirm the cluster is active and your current IP is allowed in Atlas Network Access.
- Check that your DNS/network can resolve the Atlas hostname.
Redis ENOTFOUND or connection errors
- Verify the Redis Cloud endpoint and port in Backend/src/config/redis.js.
- Confirm the Redis database is active and the password is correct.
- Check DNS/network connectivity.
Sass compiler not found
From the Frontend directory, install the Sass compiler used by the project:
npm install --save-dev sass-embedded
Future Improvements
- Add environment-based frontend API configuration.
- Move Redis host and port from source code into environment variables.
- Add DOCX resume parsing to match the frontend's advertised upload formats.
- Add centralized backend error handling and request validation.
- Add automated tests for authentication and interview-report endpoints.
- Add deployment configuration for the frontend, backend, MongoDB, and Redis.
License
No license has been specified yet. Add a license file if you intend to allow others to use, modify, or distribute this project.
