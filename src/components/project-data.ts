export type Project = {
  id: string; title: string; shortTitle: string; category: string; status: string;
  description: string; tech: string[]; problem: string; approach: string; next: string;
  steps: string[]; source?: string; accent: string; filters: string[];
};
export const projects: Project[] = [
  {
    id: "bus", title: "Bus Arrival & Delay Prediction", shortTitle: "Bus arrival intelligence", category: "Predictive ML · Full stack", status: "In development",
    description: "Predicting arrival times and communicating bus delays with simulated GPS and a parent-facing portal.",
    tech: ["LightGBM", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
    problem: "Arrival times are uncertain when traffic changes, and parents need useful information without unnecessary notifications.",
    approach: "A synthetic-data prototype combines GPS simulation, individual stop ETA prediction, delay detection and a live map. No real student or school data is used.",
    next: "Validate ETA accuracy on held-out simulated trips, handle GPS outages and test the full flow.",
    steps: ["Simulated GPS", "ETA model", "API", "Parent dashboard"], accent: "cyan", filters: ["AI / ML", "Full stack"],
  },
  {
    id: "job", title: "JobShield", shortTitle: "Recruitment fraud detection", category: "NLP · Explainable AI", status: "In development",
    description: "Exploring explainable recruitment fraud detection with risk scores and suspicious-language signals.",
    tech: ["Python", "NLP", "Scikit-learn", "FastAPI"],
    problem: "Job seekers need to identify potentially suspicious listings without relying on guesswork.",
    approach: "Build a text-classification pipeline, compare models, and surface understandable reasons alongside a prediction. Risk signals are not proof of fraud.",
    next: "Prepare labeled datasets, evaluate on held-out examples and document false positives and limitations.",
    steps: ["Job listing", "Text features", "Classifier", "Explanation"], accent: "violet", filters: ["AI / ML", "Full stack"],
  },
  {
    id: "energy", title: "AI Energy Optimization", shortTitle: "Industrial energy insights", category: "Data analytics · Decision support", status: "College project",
    description: "A CSV-driven energy monitoring and recommendation concept for manufacturing facilities.",
    tech: ["Python", "CSV", "Analytics", "Generative AI"],
    problem: "Manufacturers need visibility into equipment energy consumption and operating schedules.",
    approach: "A software-only demonstration estimates energy usage from equipment run times, then proposes scheduling and efficiency recommendations.",
    next: "Validate the calculations and recommendations using sample data. The demo does not control real equipment or claim verified savings.",
    steps: ["CSV inputs", "Energy model", "Usage analysis", "Recommendations"], accent: "green", filters: ["AI / ML", "Data"],
  },
  {
    id: "life", title: "Life Lens", shortTitle: "AI wellness app prototype", category: "Generative AI · Mobile", status: "Prototype",
    description: "A mobile application prototype exploring AI-assisted wellness information and accessible user interfaces.",
    tech: ["FlutterFlow", "Firebase", "Gemini API"],
    problem: "Explore how conversational interfaces and simple mobile layouts can organize wellness information.",
    approach: "A FlutterFlow front end connected to Firebase and Gemini explores AI integration and interface design. This is a software prototype, not a medical service.",
    next: "Improve reliability, information quality, usability and safe boundaries.",
    steps: ["Mobile UI", "Firebase", "AI integration", "Information"], source: "https://github.com/Dinesh2k06/Life-Lens", accent: "pink", filters: ["Full stack", "AI / ML"],
  },
  {
    id: "sign", title: "Sign Language to Text", shortTitle: "Computer vision translation", category: "Computer vision · ML", status: "Prototype",
    description: "Recognizing hand gestures from a camera feed and translating them into text with computer vision.",
    tech: ["Python", "OpenCV", "TensorFlow", "Keras", "NumPy"],
    problem: "Explore how computer vision can support communication through gesture recognition.",
    approach: "Capture visual input, preprocess hand gestures, classify gestures, then display their corresponding text.",
    next: "Evaluate across varied backgrounds and lighting, and extend the vocabulary beyond the supported gestures.",
    steps: ["Camera feed", "Preprocessing", "Classifier", "Text output"], source: "https://github.com/Dinesh2k06/Sign-Language-to-Text-Converter", accent: "blue", filters: ["AI / ML"],
  },
];
