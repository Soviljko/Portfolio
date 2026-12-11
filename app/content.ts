export const profile = {
  name: "Ognjen Sovilj",
  role: "Software engineer",
  location: "Novi Sad, Serbia",
  email: "sovilj.ognjen12@gmail.com",
  github: "https://github.com/Soviljko",
  linkedin: "https://www.linkedin.com/in/ognjen-sovilj",
  cv: "/Ognjen_Sovilj_CV.pdf",
  siteRepo: "https://github.com/Soviljko/Portfolio",
};

export const intro = [
  "I build complete applications, from the database to the interface.",
  "I keep the structure clean and test what I build.",
  "When my software gives an answer, you can check where it came from.",
];

export type Project = {
  id: string;
  title: string;
  summary: string;
  details: string[];
  stack: string;
  repo: string;
  image?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    id: "doccite",
    title: "DocCite",
    summary:
      "Ask questions about your own PDF and DOCX files and get answers that cite the file, the page and the exact text behind them.",
    details: [
      "Parses documents page by page, converting DOCX to PDF with LibreOffice so page numbers match what you see in Word.",
      "Finds relevant passages with hybrid search: OpenAI embeddings and BM25, merged with Reciprocal Rank Fusion, so exact names and numbers are not missed.",
      "Checks every quote against the full text of its page. Near matches are replaced with the real text, the rest are dropped, and when the documents do not contain the answer, the app says so.",
      "Parsing, search, prompting and citation checks are written from scratch, without RAG frameworks. Tests run without calling the OpenAI API.",
    ],
    stack: "Python, FastAPI, PyMuPDF, OpenAI API, BM25, rapidfuzz, pytest, Docker",
    repo: "https://github.com/Soviljko/DocCite",
  },
  {
    id: "gym-tracker",
    title: "Gym Tracker",
    summary:
      "A full-stack app for logging workouts and tracking weekly progress, with registration and JWT authentication.",
    details: [
      "Backend built with Clean Architecture in four layers: Domain, Application, Infrastructure and API.",
      "Each user can access only their own data.",
      "MySQL runs in Docker Compose, with EF Core migrations and unit tests for the weekly summary logic.",
    ],
    stack: "ASP.NET Core (.NET 9), Entity Framework Core, MySQL, JWT, Angular 21, Docker Compose, xUnit",
    repo: "https://github.com/Soviljko/gym-tracker",
    image: {
      src: "/images/gym-tracker.webp",
      alt: "Gym Tracker table of logged workouts, with date, type, duration, calories, intensity, fatigue and notes",
      width: 1200,
      height: 750,
    },
  },
  {
    id: "budget-tracker",
    title: "Budget Tracker API",
    summary:
      "A REST API for income, expenses, monthly budgets per category and monthly summaries.",
    details: [
      "Filters, pagination and one error format across the whole API.",
      "Imports a CSV file of 1,000,000 rows in about 25 seconds by streaming the file and saving rows in batches of 5,000.",
      "Stores money in cents to avoid rounding errors, and enforces data rules in the database with unique constraints and foreign keys.",
    ],
    stack: "Python, FastAPI, Pydantic v2, SQLAlchemy 2, SQLite, pytest, Ruff",
    repo: "https://github.com/Soviljko/budget-tracker",
    image: {
      src: "/images/budget-tracker.webp",
      alt: "Swagger documentation of the Budget Tracker API, listing the category and transaction endpoints",
      width: 1200,
      height: 739,
    },
  },
  {
    id: "ai-regulation",
    title: "AI Regulation & Policy Interpreter",
    summary:
      "A distributed system of three microservices that answers questions about laws and regulations in plain language.",
    details: [
      "A document store, an LLM service and a web service, coordinated through a REST API gateway that handles uploads, version history and questions.",
      "Every answer cites the exact article and includes a confidence score, so it can be checked against the source.",
    ],
    stack: "C#, .NET 8, ASP.NET Core, Azure Service Fabric, Azure Table Storage, OpenRouter API",
    repo: "https://github.com/Soviljko/AIRegulationInterpreter",
  },
  {
    id: "nyc-load",
    title: "NYC Electricity Load Forecasting",
    summary:
      "An end-to-end pipeline that forecasts hourly electricity load for New York City up to 7 days ahead.",
    details: [
      "Configurable LSTM and GRU networks, trained on weather and lag features with early stopping.",
      "A Streamlit app for data import, tuning, training visualization and CSV export.",
      "A MAPE of 0.83% on a held-out test set.",
    ],
    stack: "Python, Keras, Pandas, NumPy, scikit-learn, Streamlit, SQLite",
    repo: "https://github.com/Soviljko/nyc-electricity-load-forecasting",
  },
];

export const skills: { area: string; items: string }[] = [
  { area: "Backend", items: "C#, ASP.NET Core, Entity Framework Core, Python, FastAPI, Pydantic, SQLAlchemy, REST APIs, JWT, microservices" },
  { area: "Frontend", items: "Angular, TypeScript, HTML, CSS, JavaScript" },
  { area: "Machine learning and data", items: "Keras, scikit-learn, Pandas, NumPy, Streamlit" },
  { area: "Databases", items: "MySQL, SQLite, SQL, Azure Table Storage" },
  { area: "Tools", items: "Git, GitHub, Docker Compose, Azure, xUnit, pytest, Swagger / OpenAPI" },
  { area: "Architecture", items: "Clean Architecture, layered and feature-based design" },
];

export const education = [
  {
    degree: "M.Sc. in Applied Software Engineering",
    school: "Faculty of Technical Sciences, University of Novi Sad",
    years: "2025 to present",
    note: "Thesis and internship remaining",
  },
  {
    degree: "B.Sc. in Applied Software Engineering",
    school: "Faculty of Technical Sciences, University of Novi Sad",
    years: "2021 to 2025",
    note: "GPA 8.21 out of 10",
  },
];

export const languages = "English at B2 level, Serbian as my native language.";
