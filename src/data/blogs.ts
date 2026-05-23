export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  url: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "llm-orchestration",
    title: "Building Scalable LLM Orchestration Pipelines",
    excerpt: "A deep dive into designing fault-tolerant pipelines for chaining large language models in production healthcare systems.",
    date: "May 2026",
    readTime: "8 min read",
    url: "https://medium.com/@hrishityelchuri2017",
    tags: ["LLM", "MLOps", "Healthcare"]
  },
  {
    id: "product-metrics",
    title: "The PM\u0027s Guide to Data-Driven Product Metrics",
    excerpt: "How to move beyond vanity metrics and build a measurement framework that actually drives product decisions.",
    date: "Apr 2026",
    readTime: "6 min read",
    url: "https://medium.com/@hrishityelchuri2017",
    tags: ["Product", "Analytics", "Growth"]
  },
  {
    id: "transformer-attention",
    title: "Attention Is All You Need — But Is It Enough?",
    excerpt: "Exploring the limits of self-attention in vision transformers and the emerging hybrid architectures pushing boundaries.",
    date: "Mar 2026",
    readTime: "10 min read",
    url: "https://medium.com/@hrishityelchuri2017",
    tags: ["Deep Learning", "Vision", "Research"]
  }
];
