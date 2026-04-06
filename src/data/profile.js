export const profile = {
  name: "Ripesh Ghimire",
  title: "AI Software Engineer",
  tagline: "Building production-ready ML/NLP systems. From RAG pipelines to voice synthesis.",
  bio: "AI Software Engineer with over a year of experience developing production-ready ML/NLP systems. Proven history in deploying custom chatbots using Retrieval-Augmented Generation, LangChain, and Docker-based containerization. Expertise in Python, modern ML tooling, and agile methodologies supports effective cloud deployments and data-driven solutions. Adept at translating research into scalable, secure, and compliant implementations.",
  location: "Lalitpur, Nepal",
  email: "ripeshghimire987@gmail.com",
  phone: "+977-9861366145",
  social: {
    github: "https://github.com/ripeshghimire",
    linkedin: "https://linkedin.com/in/ripeshghimire",
  },
};

export const experience = [
  {
    role: "ML Engineer",
    company: "Next AI",
    period: "05/2025 – 01/2026",
    location: "Kathmandu, Nepal",
    bullets: [
      "Built a robust, production-ready load balancing system using RabbitMQ aio-pika and asyncio, supporting high-throughput job dispatching across multiple workers.",
      "Implemented advanced features: concurrency control, timeout handling, job retries, queue length limiting, and auto-reconnection logic for fault tolerance.",
      "Integrated with FastAPI for job publishing endpoints and live monitoring.",
      "Developed advanced voice cloning systems for realistic speech synthesis.",
      "Optimized and scaled processing pipelines using GPU acceleration to significantly improve performance and reduce latency.",
      "Built a legal chatbot leveraging RAG techniques to deliver accurate, context-aware responses.",
      "Containerized the entire system using Docker for easy deployment and testing.",
    ],
  },
  {
    role: "Junior AI Developer",
    company: "Code Himalaya",
    period: "08/2024 – 03/2025",
    location: "Nepal",
    bullets: [
      "Engineered a custom chatbot for the Population Foundation of India using RAG with LangChain, Elasticsearch, and FastAPI.",
      "Applied the RAG approach to deliver accurate, context-aware responses on an extensive corpus of medical data.",
      "Integrated Elasticsearch for efficient indexing and searching, utilizing FastAPI to construct a high-performance RESTful API.",
      "Containerized the application with Docker, aligning with best practices in ML deployment and MLOps pipelines.",
      "Designed and developed an advanced conversational AI chatbot (nia_chatbot) using Hugging Face models.",
      "Implemented gRPC for efficient, real-time communication across various client applications.",
      "Optimized model performance through fine-tuning of pre-trained Hugging Face models.",
    ],
  },
  {
    role: "Instructor",
    company: "Techspire College",
    period: "11/2024 – 03/2025",
    location: "Nepal",
    bullets: [
      "Designed and delivered a non-credit 'Introduction to AI/ML' course tailored for beginners with limited Python experience.",
      "Developed structured curriculum covering foundational AI/ML concepts including supervised/unsupervised learning, model evaluation, and real-world applications.",
      "Created hands-on coding exercises and projects using Python and scikit-learn to reinforce theoretical concepts.",
      "Simplified complex machine learning topics for accessibility, improving engagement and comprehension among non-technical students.",
    ],
  },
];

export const education = [
  {
    degree: "BIM (Bachelor of Information Management)",
    institution: "IMS College",
    period: "2020 – 2025",
  },
];

export const certifications = [
  {
    name: "Data Science and Machine Learning",
    issuer: "Deerwalk Training Institute",
    year: "2023",
    description:
      "Proficient in Python, Pandas, NumPy, and machine learning tools. Completed a sentiment analysis project. Skills include data manipulation, analysis, and modeling.",
  },
];

export const skills = {
  "Programming Languages & Frameworks": ["Python", "FastAPI"],
  "AI & Machine Learning": [
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "LLM",
    "TensorFlow",
    "Scikit-Learn",
    "LangChain",
    "Hugging Face",
  ],
  "Data & Infra": ["NumPy", "Pandas", "Matplotlib", "Elasticsearch", "RabbitMQ", "Docker", "gRPC", "RAG"],
};
