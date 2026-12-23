export type WorkflowStep = {
  label: string;
  detail: string;
};

export type Project = {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  status: string;
  description: string;
  tech: string[];
  problem: string;
  approach: string;
  architecture: string;
  challenges: string;
  next: string;
  steps: WorkflowStep[];
  source?: string;
  accent: string;
  filters: string[];
};

export const projects: Project[] = [
  {
    id: "bus",
    title: "Parent Bus Arrival & Delay Prediction",
    shortTitle: "Bus arrival intelligence",
    category: "Predictive ML · Full stack",
    status: "In development",
    description:
      "Predicting arrival times and communicating bus delays with simulated GPS and a parent-facing portal.",
    tech: ["LightGBM", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
    problem:
      "Arrival times are uncertain when traffic changes, and parents need useful updates without unnecessary notification noise.",
    approach:
      "A synthetic-data prototype combines GPS simulation, stop-level ETA prediction, delay detection, and a live map interface. No real student or school data is used.",
    architecture:
      "Next.js parent portal communicates with a FastAPI inference service backed by LightGBM ETA estimation and PostgreSQL trip state, containerized with Docker.",
    challenges:
      "Handling noisy or delayed simulated GPS updates without triggering false delay alerts while keeping stop-by-stop ETAs consistent.",
    next: "Validate ETA behavior on held-out simulated trips, handle GPS dropouts gracefully, and test the end-to-end flow.",
    steps: [
      { label: "Simulated GPS", detail: "Generates synthetic route coordinates, speed, and stop timestamps." },
      { label: "ETA model", detail: "LightGBM estimates remaining travel time to upcoming stops." },
      { label: "FastAPI service", detail: "Exposes predicted ETAs and delay flags over REST endpoints." },
      { label: "Parent portal", detail: "Next.js interface renders route state and clear arrival updates." },
    ],
    accent: "cyan",
    filters: ["AI / ML", "Full stack"],
  },
  {
    id: "job",
    title: "JobShield",
    shortTitle: "Recruitment fraud detection",
    category: "NLP · Explainable AI",
    status: "In development",
    description:
      "Exploring explainable recruitment fraud detection with risk scores and suspicious-language signals.",
    tech: ["Python", "NLP", "Scikit-learn", "FastAPI"],
    problem:
      "Job seekers need a clearer way to inspect potentially suspicious job listings without relying solely on guesswork.",
    approach:
      "Builds a text-classification pipeline, compares baseline models, and surfaces human-readable risk signals alongside predictions. Risk signals are advisory, not proof of fraud.",
    architecture:
      "Python NLP preprocessing and Scikit-learn classifier pipeline served through a FastAPI endpoint returning risk scores and highlighted phrases.",
    challenges:
      "Reducing false positives on legitimate postings that use urgent wording and keeping explanations understandable for non-technical users.",
    next: "Curate labeled evaluation examples, benchmark baseline models on held-out splits, and document limitations.",
    steps: [
      { label: "Job listing", detail: "Accepts job title, description, and compensation text inputs." },
      { label: "Text features", detail: "Cleans text and extracts TF-IDF / linguistic indicator features." },
      { label: "Classifier", detail: "Scikit-learn model scores likelihood of suspicious patterns." },
      { label: "Explanation", detail: "Surfaces top contributing terms and advisory risk signals." },
    ],
    accent: "violet",
    filters: ["AI / ML", "Full stack"],
  },
  {
    id: "energy",
    title: "AI-Based Energy Optimization",
    shortTitle: "Industrial energy insights",
    category: "Data analytics · Decision support",
    status: "College project",
    description:
      "A CSV-driven energy monitoring and recommendation concept for manufacturing facilities.",
    tech: ["Python", "CSV", "Analytics", "Generative AI"],
    problem:
      "Manufacturers need clearer visibility into equipment energy consumption and peak operating schedules.",
    approach:
      "A software-only demonstration estimates energy usage from equipment run times, then proposes scheduling and efficiency recommendations.",
    architecture:
      "Python data ingestion parses CSV equipment logs, computes load profiles, and pairs summary metrics with Generative AI recommendation prompts.",
    challenges:
      "Structuring inconsistent CSV equipment logs into clean time-window aggregations and keeping AI recommendations grounded in computed totals.",
    next: "Validate calculations on broader sample datasets. The demo does not control real equipment or claim verified savings.",
    steps: [
      { label: "CSV inputs", detail: "Parses equipment runtime and power rating records from CSV." },
      { label: "Energy model", detail: "Aggregates estimated kWh usage across shifts and machines." },
      { label: "Usage analysis", detail: "Identifies peak load intervals and idle consumption." },
      { label: "Recommendations", detail: "Generates human-readable scheduling suggestions." },
    ],
    accent: "green",
    filters: ["AI / ML", "Data"],
  },
  {
    id: "life",
    title: "Life Lens",
    shortTitle: "AI wellness app prototype",
    category: "Generative AI · Mobile",
    status: "Prototype",
    description:
      "A mobile application prototype exploring AI-assisted wellness information and accessible user interfaces.",
    tech: ["FlutterFlow", "Firebase", "Gemini API"],
    problem:
      "Explore how conversational interfaces and simple mobile layouts can organize everyday wellness information.",
    approach:
      "A FlutterFlow front end connected to Firebase and the Gemini API explores AI integration and mobile interface design. This is a software prototype, not a medical service.",
    architecture:
      "FlutterFlow cross-platform UI backed by Firebase authentication/storage and Gemini API calls for structured informational responses.",
    challenges:
      "Designing clear guardrails so AI-generated wellness information stays concise, readable on mobile screens, and clearly non-diagnostic.",
    next: "Improve response reliability, usability, and safe information boundaries.",
    steps: [
      { label: "Mobile UI", detail: "FlutterFlow screens capture user queries and preferences." },
      { label: "Firebase", detail: "Manages user sessions and persisted app state." },
      { label: "Gemini API", detail: "Processes prompts to structure helpful wellness summaries." },
      { label: "Safe display", detail: "Presents concise cards with clear non-medical disclaimers." },
    ],
    source: "https://github.com/Dinesh2k06/Life-Lens",
    accent: "pink",
    filters: ["Full stack", "AI / ML"],
  },
  {
    id: "sign",
    title: "Sign Language to Text",
    shortTitle: "Computer vision translation",
    category: "Computer vision · ML",
    status: "Prototype",
    description:
      "Recognizing hand gestures from a camera feed and translating them into text with computer vision.",
    tech: ["Python", "OpenCV", "TensorFlow", "Keras", "NumPy"],
    problem:
      "Explore how computer vision can support accessible communication through real-time gesture recognition.",
    approach:
      "Captures visual input, preprocesses hand gesture regions, classifies gestures using a neural network, and displays corresponding text.",
    architecture:
      "OpenCV frame capture pipeline feeding normalized NumPy arrays into a TensorFlow/Keras classifier for live label output.",
    challenges:
      "Maintaining consistent classification across varying lighting conditions, camera angles, and background clutter.",
    next: "Evaluate across varied backgrounds and lighting, and extend the supported gesture vocabulary.",
    steps: [
      { label: "Camera feed", detail: "OpenCV captures live video frames and isolates ROI." },
      { label: "Preprocessing", detail: "Resizes and normalizes frame tensors with NumPy." },
      { label: "Classifier", detail: "TensorFlow / Keras model predicts gesture class." },
      { label: "Text output", detail: "Maps recognized gesture classes to readable text." },
    ],
    source: "https://github.com/Dinesh2k06/Sign-Language-to-Text-Converter",
    accent: "blue",
    filters: ["AI / ML"],
  },
];
