export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string;
  layout: 'full' | 'half';
  color: string;
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'LANGUAGES & LIBRARIES',
    icon: 'code',
    layout: 'full',
    color: 'primary',
    skills: [
      'Python', 'C', 'C++', 'JavaScript', 'SQL',
      'Pandas', 'Numpy', 'NLTK', 'Huggingface Transformers',
      'Tensorflow', 'Pytorch', 'scikit-learn', 'OpenCV'
    ]
  },
  {
    title: 'TOOLS & FRAMEWORKS',
    icon: 'handyman',
    layout: 'half',
    color: 'primary',
    skills: [
      'GIT', 'MongoDB', 'Tableau', 'Streamlit',
      'RAG', 'MCP', 'Langchain', 'Transformer',
      'LLMs', 'GenAI', 'OCR', 'REST APIs'
    ]
  },
  {
    title: 'CLOUD & MLOPS',
    icon: 'cloud',
    layout: 'half',
    color: 'primary',
    skills: [
      'Ml Flow', 'Docker', 'Azure', 'DVC', 'Fast API', 'OTel'
    ]
  }
];
