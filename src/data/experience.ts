export interface Milestone {
  company: string;
  period: string;
  role: string;
  description: string;
  highlights: string[];
  icon: string;
  isPresent?: boolean;
}

export const experience: Milestone[] = [
  {
    company: 'Pixa AI',
    period: 'Dec 2025 — Feb 2026',
    role: 'ML and SDE Intern',
    description: 'Developed advanced speech-to-speech pipelines, long-context audio modeling recurrent architectures, and dynamic program forced alignment systems.',
    highlights: [
      'Built a speech-to-speech pipeline for long-context audio modeling using advanced recurrent architectures, enabling stable training.',
      'Developed an agent-driven orchestration system for TTS evaluation, automating data processing, inference, and quality assessment.',
      'Implemented forced alignment using dynamic programming and designed audio quality scoring for reliable, high-fidelity outputs.'
    ],
    icon: 'graphic_eq'
  },
  {
    company: 'Tredence Analytics',
    period: 'May 2025 — Jul 2025',
    role: 'Data Science and MLOps Intern',
    description: 'Designed multi-agent AI platforms and deployed robust, containerized MLOps monitoring systems to maximize planning accuracy and reduce latency.',
    highlights: [
      'Built AI systems including a multi-agent travel planner (CrewAI, LangChain) and a PDF QA platform using RAG and microservices.',
      'Integrated real-time monitoring (OpenTelemetry, Arize AI, Prometheus) to detect drift, reduce latency, and optimize pipeline performance.',
      'Collaborated across AI, product, and infra teams to containerize services, automate feedback loops, and achieve 95% planning accuracy.'
    ],
    icon: 'insights'
  },
  {
    company: 'Research Internship, IIT (BHU), Varanasi',
    period: 'May 2024 — Aug 2024',
    role: 'Research Intern',
    description: 'Engineered high-accuracy neural temporal modeling networks for energy prediction utilizing metaheuristic swarm search algorithm tuning.',
    highlights: [
      'Designed an LSTM-based wind speed extrapolation model, improving MSE from 4.0005 to 0.0102 and R² from -0.0001 to 0.9974.',
      'Led data preprocessing and pipeline development, including missing value handling, scaling, and TensorFlow dataset creation.',
      'Optimised model performance using Sparrow Search Optimization (SSO), PSO, TSO, and GWO, reducing RMSE by 94.9%.'
    ],
    icon: 'school'
  }
];
