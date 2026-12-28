// Source: the resume supplied by Pawan. Keep professional details here, not in layouts.
// Internal project names are intentionally described generically for the public site.
export const profile = {
  name: 'Pawan', fullName: 'Pawan Mishra',
  location: 'Bengaluru, India',
  description: 'Pawan Mishra is a software engineer in Bengaluru working on backend systems, distributed data pipelines, and AI-powered applications, with a love for thoughtful software design and reliable systems.',
  positioning: 'I build backend, data, and AI systems — from cloud surveillance pipelines at Goldman Sachs to GenAI tools that help engineers debug faster.',
  proofLine: 'Spark · Snowflake · AWS · Spring Boot · React · Azure OpenAI',
  about: [
    'I’m a software engineer in Bengaluru working across backend systems, distributed data pipelines, and applied AI. At Goldman Sachs I work on compliance surveillance platforms and cloud data migration; before that, at Informatica, I built GenAI tooling for log analysis and support engineering.',
    'Outside work I explore system design, electronics, and how things work under the hood — hence the engineering notes and the ESP32 robot.',
  ],
  skillGroups: [
    { name: 'Languages', skills: 'Python, Java, SQL, JavaScript / TypeScript' },
    { name: 'Backend & data', skills: 'Spring Boot, FastAPI, Node.js, PySpark, PostgreSQL, Redis, Apache Iceberg' },
    { name: 'AI', skills: 'LangChain, RAG, Azure OpenAI, OpenSearch (k-NN)' },
    { name: 'Cloud & DevOps', skills: 'AWS (Glue, Lambda, S3, OpenSearch, CloudWatch), Snowflake, Docker, ECS / EKS, Jenkins, Ansible, GitHub Actions' },
  ],
  education: { degree: 'B.Tech in Information Technology', school: 'IIIT Bhubaneswar', period: '2019 — 2023' },
  email: 'pawan994567@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/pawankm21' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pawan-kumar-mishra/' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/castrocee/' },
  ],
  experience: [
    { company: 'Goldman Sachs', period: 'JUL 2025 — PRESENT', logo: '/logos/goldman-sachs.svg', logoClass: 'logo-goldman', logoWidth: 58,
      roles: [
        { title: 'Software Engineer Associate', period: 'NOV 2026 — PRESENT' },
        { title: 'Software Engineer Analyst', period: 'JUL 2025 — NOV 2026' },
      ],
      highlights: [
        'Building a compliance-wide surveillance platform and migrating legacy surveillance systems to Spark, Snowflake, and AWS.',
        'Pipeline and cloud-migration work that cut false positives by 90% and improved surveillance job runtime 14×.',
        'Added controls and automated retries across surveillance workflows, reaching 95% SLA adherence.',
      ],
      skills: 'Python · PySpark · Snowflake · AWS (S3, Lambda, Glue) · SQL' },
    { company: 'Informatica', period: 'JUN 2023 — JUN 2025', logo: '/logos/informatica.svg', logoClass: 'logo-informatica', logoWidth: 32,
      roles: [
        { title: 'Software Engineer', period: 'JAN 2025 — JUN 2025' },
        { title: 'Associate Software Engineer', period: 'JUN 2023 — JAN 2025' },
      ],
      highlights: [
        'Built a GenAI log-analysis platform (Spring Boot, React, Azure OpenAI) with 84% adoption, analysing 20,000+ support cases in its first year.',
        'Automated customer-environment replication, improving troubleshooting efficiency by 50%.',
        'Built a reusable React component library that sped up UI development by 40%, plus CI/CD with Jenkins, Ansible, and GitHub Actions.',
      ],
      skills: 'Java · Spring Boot · React · LangChain · Elasticsearch / OpenSearch · Azure OpenAI' },
  ],
};
export const topics = [
  { name: 'AI & LLM engineering', question: 'What makes an AI application useful beyond the demo?' },
  { name: 'System design', question: 'What changes when a system has to grow?' },
  { name: 'Electronics', question: 'What can I learn by making something physical?' },
];
