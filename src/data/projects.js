export const projects = [
  {
    id: "rag-chatbot",
    title: "Medical RAG Chatbot",
    description:
      "Custom chatbot for the Population Foundation of India. Uses Retrieval-Augmented Generation with LangChain and Elasticsearch to deliver accurate, context-aware responses on a large medical corpus.",
    tech: ["Python", "LangChain", "Elasticsearch", "FastAPI", "Docker"],
    github: "https://github.com/ripeshghimire",
    live: null,
    featured: true,
  },
  {
    id: "nia-chatbot",
    title: "Nia Conversational AI",
    description:
      "Advanced conversational AI system powered by fine-tuned Hugging Face models. Features gRPC-based real-time communication for seamless multi-client integration.",
    tech: ["Python", "Hugging Face", "gRPC", "FastAPI", "Docker"],
    github: "https://github.com/ripeshghimire",
    live: null,
    featured: true,
  },
  {
    id: "load-balancer",
    title: "ML Job Queue & Load Balancer",
    description:
      "Production-ready distributed job dispatching system built with RabbitMQ and asyncio. Features concurrency control, timeout handling, fault-tolerant auto-reconnection, and GPU-accelerated processing pipelines.",
    tech: ["Python", "RabbitMQ", "aio-pika", "FastAPI", "Docker"],
    github: "https://github.com/ripeshghimire",
    live: null,
    featured: true,
  },
  {
    id: "voice-cloning",
    title: "Voice Cloning System",
    description:
      "Advanced voice synthesis pipeline for realistic speech cloning. Optimized with GPU acceleration for significantly improved throughput and reduced latency.",
    tech: ["Python", "TensorFlow", "GPU", "Docker"],
    github: "https://github.com/ripeshghimire",
    live: null,
    featured: false,
  },
  {
    id: "legal-chatbot",
    title: "Legal RAG Chatbot",
    description:
      "RAG-powered chatbot for a law firm delivering accurate, context-aware responses over a legal document corpus.",
    tech: ["Python", "LangChain", "RAG", "FastAPI"],
    github: "https://github.com/ripeshghimire",
    live: null,
    featured: false,
  },
];
