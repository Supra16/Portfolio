import type {
  ContactInfo,
  EducationEntry,
  ExperienceEntry,
  LeadershipEntry,
  ProjectEntry,
  SkillGroup,
} from "@/types/portfolio";

export const contact: ContactInfo = {
  email: "suprathik639@gmail.com",
  linkedIn: "https://www.linkedin.com/in/svinayakula",
  github: "https://github.com/Supra16",
  resume: "/Suprathik_Vinayakula_Resume.pdf",
  location: "United States",
};

export const experiences: ExperienceEntry[] = [
  {
    employer: "Capital One",
    logo: "/logos/capital-one.svg",
    role: "Software Engineering Intern",
    location: "Dallas, TX",
    dates: "Jun 2026 – Aug 2026",
    season: "2026 Season",
    summary:
      "Built real-time, serverless, and AI-powered services for cross-platform notification and automotive inventory experiences.",
    featuredMetric: "40% lower inbox latency",
    achievements: [
      "Reduced end-to-end notification inbox latency by 40% by extending a real-time Kafka pipeline to persist push notifications directly to DynamoDB, eliminating a separate iOS-side capture layer.",
      "Enabled notification inbox sync across iOS, Android, and web by architecting and provisioning a serverless backend with NestJS, AWS Lambda, API Gateway, and DynamoDB.",
      "Achieved sub-100ms p95 vector-search latency with an AWS OpenSearch kNN and Amazon Titan embedding RAG pipeline, integrating Claude tool use to ground recommendations in live inventory.",
    ],
    technologies: [
      "Kafka",
      "NestJS",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "OpenSearch",
      "Amazon Titan",
      "Claude",
    ],
  },
  {
    employer: "Boulevard Legacy LLC",
    logo: "/logos/boulevard-card.png",
    role: "Software Engineering Intern",
    location: "New York, NY",
    dates: "May 2025 – Aug 2025",
    season: "2025 Season",
    summary:
      "Created a unified ingestion and analytics layer for hundreds of user data points across external platforms.",
    featuredMetric: "8 platform integrations",
    achievements: [
      "Built a modular pipeline to retrieve, normalize, and persist 250+ user data points in Firebase for downstream analytics.",
      "Automated ingestion from 8 external platforms through OAuth and REST APIs, adding fault-tolerant processing and error-handling workflows.",
      "Delivered sub-10-second analytics latency with a Next.js frontend and Node.js API layer for scalable retrieval and processing.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Firebase",
      "OAuth",
      "REST APIs",
    ],
  },
  {
    employer: "ILLIXR Consortium",
    logo: "/logos/illixr.png",
    role: "Undergraduate AI Researcher",
    location: "Champaign, IL",
    dates: "Nov 2024 – May 2025",
    season: "2024–25 Season",
    summary:
      "Investigated efficient neural-network inference across heterogeneous mobile compute hardware.",
    featuredMetric: "32x bandwidth reduction",
    achievements: [
      "Optimized Inception V3 CNN inference in C++ with CUDA, using shared-memory tiling and loop unrolling to reduce bandwidth in convolutional layers by 32x.",
      "Profiled inference time, power consumption, and kernel execution on Snapdragon NPUs and Adreno GPUs with Snapdragon Profiler.",
      "Explored parallel workload partitioning across heterogeneous systems to evaluate throughput and execution efficiency.",
    ],
    technologies: [
      "C++",
      "CUDA",
      "Inception V3",
      "Snapdragon Profiler",
      "Adreno GPU",
    ],
  },
  {
    employer: "Vedavaag Systems Limited",
    logo: "/logos/vedavaag.png",
    role: "Software Engineering Intern",
    location: "Princeton, NJ",
    dates: "May 2024 – Aug 2024",
    season: "2024 Season",
    summary:
      "Automated banking operations and reporting through scalable APIs, batch processing, and storage improvements.",
    featuredMetric: "42% faster data throughput",
    achievements: [
      "Developed a workflow automation platform that improved banking task throughput by 33%.",
      "Added REST APIs and Python/Supabase automation scripts, improving data throughput speed by 42% through batch uploads and storage optimizations.",
      "Used Pandas and Openpyxl to improve spreadsheet processing efficiency by 21% for reporting workflows.",
    ],
    technologies: ["Python", "Supabase", "REST APIs", "Pandas", "Openpyxl"],
  },
];

export const projects: ProjectEntry[] = [
  {
    title: "Illinois D1 Scouter",
    description:
      "A data-driven Streamlit scouting tool that filters and statistically matches transfer-portal and high-school recruits to Illinois basketball player profiles.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Streamlit",
      "Plotly",
      "Matplotlib",
    ],
    highlights: [
      "Filters NCAA players by position, height, shooting percentage, turnover rate, and other recruiting criteria.",
      "Uses cosine similarity across advanced statistics to identify recruits who resemble players on the Illinois roster.",
      "Provides radar-chart comparisons and CSV exports for downstream scouting workflows.",
    ],
    repositoryUrl: "https://github.com/Supra16/D1_Scouter",
  },
  {
    title: "Unix V6 OS",
    description:
      "A RISC-V operating system with scheduling, storage, concurrency, and virtual-memory capabilities.",
    technologies: ["RISC-V", "QEMU", "GDB", "C"],
    highlights: [
      "Developed a multithreaded round-robin CPU scheduler with timer- and condition-based interrupts.",
      "Implemented an Ext2-style file system with block storage, inode/dentry management, LRU-cached allocation, and sleep mutexes.",
      "Integrated virtual memory with forking and piping for concurrent execution of user-space programs.",
    ],
  },
  {
    title: "Custom HTTP Server",
    description:
      "A concurrent HTTP client/server focused on efficient file transfer and network-level performance analysis.",
    technologies: ["C", "TCP/UDP Sockets", "Linux", "Docker"],
    highlights: [
      "Built a multithreaded HTTP client/server in C with TCP sockets to support concurrent requests and efficient file transfer.",
      "Debugged performance with tcpdump and Wireshark and tested the system in virtualized environments.",
    ],
  },
  {
    title: "Illini EV Autonomous System",
    description:
      "Autonomous braking, lane-switching, and path-planning systems developed as Autonomous Lead for Illini EV Concept.",
    technologies: ["C++", "ROS 2", "BehaviorTree.CPP", "Groot2", "Nav2"],
    highlights: [
      "Designed behavior trees for autonomous braking and lane switching with Groot2 and implemented them in C++ using BehaviorTree.CPP.",
      "Implemented and tested Dijkstra's algorithm with Nav2, reducing collision frequency by 27% and improving pathfinding speed by 36% over previous attempts.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    description: "Core languages used to ship systems and applications.",
    skills: [
      "Java",
      "Python",
      "C/C++",
      "JavaScript",
      "TypeScript",
      "MySQL",
      "HTML/CSS",
    ],
  },
  {
    name: "Frameworks",
    description: "Frameworks and platforms used across full-stack, AI, and robotics work.",
    skills: [
      "React",
      "Node.js",
      "Flask",
      "Angular",
      "FastAPI",
      "Keras",
      "PyTorch",
      "Apache Spark",
      "ROS 2",
    ],
  },
  {
    name: "Tools",
    description: "Infrastructure and developer tools supporting reliable delivery.",
    skills: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Git",
      "Linux/Unix",
      "MongoDB",
      "VS Code",
      "Visual Studio",
      "Android Studio",
      "SystemVerilog",
      "Shell Scripting",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    institution: "University of Illinois Urbana-Champaign",
    degree: "Master of Science in Computer Science",
    graduation: "May 2027",
    gpa: "4.0",
    coursework: [
      "Operating Systems",
      "Networks",
      "Database Systems",
      "Parallel Computing",
      "Machine Learning",
      "Computer Security",
    ],
  },
  {
    institution: "University of Illinois Urbana-Champaign",
    degree: "Bachelor of Science in Computer Engineering",
    graduation: "May 2026",
    gpa: "3.89",
    coursework: [
      "Operating Systems",
      "Networks",
      "Database Systems",
      "Parallel Computing",
      "Machine Learning",
      "Computer Security",
    ],
  },
];

export const leadership: LeadershipEntry[] = [
  {
    organization: "Illini EV Concept",
    role: "Autonomous Lead",
    summary:
      "Led autonomous behavior and path-planning work for an electric vehicle team.",
    achievements: [
      "Designed behavior trees for autonomous braking and lane switching with Groot2 and implemented them in C++ using BehaviorTree.CPP.",
      "Tested ROS 2 path-planning algorithms and implemented Dijkstra’s algorithm with Nav2, reducing collision frequency by 27% and improving pathfinding speed by 36% over previous attempts.",
    ],
    technologies: ["C++", "ROS 2", "BehaviorTree.CPP", "Groot2", "Nav2"],
  },
];
