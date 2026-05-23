export interface Project {
  id: string;
  category: 'ai' | 'systems';
  title: string;
  image: string;
  tags: string[];
  description: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: 'trip-planner',
    category: 'ai',
    title: 'CrewAI Trip Planner',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    tags: ['CrewAI', 'LangChain', 'Python', 'GenAI'],
    description: 'Multi-agent travel planning assistant that generates personalized itineraries with dynamic memory routing.',
    githubUrl: 'https://github.com/Hrishitcodethis/crewAI-trip-planner'
  },
  {
    id: 'waste-detection',
    category: 'ai',
    title: 'End-to-End Waste Detection',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
    tags: ['YOLOv5', 'PyTorch', 'Computer Vision', 'LabelImg'],
    description: 'Real-time multi-class solid waste detection and sorting pipeline achieving 97.6% mAP.',
    githubUrl: 'https://github.com/Hrishitcodethis/end-to-end-waste-detection'
  },
  {
    id: 'delivery-prediction',
    category: 'systems',
    title: 'Swiggy Delivery Time Prediction',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80',
    tags: ['FastAPI', 'Docker', 'MLflow', 'DVC', 'AWS'],
    description: 'MLOps predictive pipeline with stacked ensemble models, Optuna hyper-tuning, and automated CD staging.',
    githubUrl: 'https://github.com/Hrishitcodethis/swiggy-delivery_time_prediction'
  },
  {
    id: 'credit-risk',
    category: 'systems',
    title: 'Credit Risk Modelling',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    tags: ['Python', 'Scikit-Learn', 'Risk Analysis'],
    description: 'Advanced probabilistic credit risk scorecard modeling and probability of default calculations.',
    githubUrl: 'https://github.com/Hrishitcodethis/credit-risk'
  },
  {
    id: 'pfliforest-sim',
    category: 'systems',
    title: 'Federated Privacy-Preserving Isolation Forest',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    tags: ['Federated Learning', 'Privacy', 'Anomaly Detection'],
    description: 'Privacy-preserving decentralized anomaly detection simulator using Federated Isolation Forests.',
    githubUrl: 'https://github.com/Hrishitcodethis/pfliforest-sim'
  },
  {
    id: 'mri-segmentation',
    category: 'ai',
    title: 'MRI Brain Tumor Segmentation',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80',
    tags: ['U-Net', 'PyTorch', 'Medical Imaging'],
    description: 'Deep learning segmentation model utilizing custom U-Net architectures for automated brain tumor detection.',
    githubUrl: 'https://github.com/Hrishitcodethis/MRI-BrainTumor-Segmentation'
  },
  {
    id: 'db-profiler',
    category: 'ai',
    title: 'AI-Powered DB Profiler',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80',
    tags: ['LLMs', 'SQL', 'Database Analysis'],
    description: 'Intelligent database profiling tool that automatically parses schemas and generates rich operational analytics.',
    githubUrl: 'https://github.com/Hrishitcodethis/AI-powered-db-profiler'
  },
  {
    id: 'adventure-ai',
    category: 'ai',
    title: 'Choose Your Own Adventure AI',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    tags: ['NLP', 'Generative Storytelling', 'React'],
    description: 'Interactive text adventure game driven by real-time LLM storytelling and structural branch management.',
    githubUrl: 'https://github.com/Hrishitcodethis/choose-your-own-adventure-AI'
  },
  {
    id: 'pdf-extraction-mcp',
    category: 'systems',
    title: 'PDF Extraction MCP',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
    tags: ['Model Context Protocol', 'Node.js', 'Parser'],
    description: 'Model Context Protocol server enabling LLMs to intelligently parse and query unstructured PDF files.',
    githubUrl: 'https://github.com/Hrishitcodethis/PDF-Extraction-MCP'
  },
  {
    id: 'real-estate-predictor',
    category: 'systems',
    title: 'Real Estate Predictor',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    tags: ['Regression', 'FastAPI', 'Data Analytics'],
    description: 'Interactive real estate valuation engine driven by geographical feature analysis and localized modeling.',
    githubUrl: 'https://github.com/Hrishitcodethis/Real_estate_predictor'
  }
];
