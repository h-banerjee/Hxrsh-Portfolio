import { FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: "KnightMind — Chess Engine Platform",
    description: "Built a chess engine from scratch (~1200 Elo) using Minimax with Alpha-Beta pruning and a custom evaluation function. Includes real-time multiplayer gameplay using WebRTC and move analysis.",
    year: "2024",
    tags: ["JavaScript", "Minimax", "Alpha-Beta Pruning", "WebRTC"],
    dotColor: "bg-amber-400"
  },
  {
    title: "ModelForge — Intelligent AutoML Platform",
    description: "End-to-end ML platform for classification. Automatically preprocesses datasets, trains multiple models, compares performance (F1, ROC-AUC), and explains predictions using SHAP.",
    year: "2024",
    tags: ["Python", "Flask", "scikit-learn", "SHAP", "AWS"],
    dotColor: "bg-blue-400"
  },
  {
    title: "HoopVision — Basketball Analytics Engine",
    description: "YOLO-based computer vision system that detects and tracks players, passes, shot attempts, and scoring events. Runs on GPU-backed AWS EC2 infrastructure.",
    year: "2024",
    tags: ["Python", "YOLOv5", "OpenCV", "AWS EC2"],
    dotColor: "bg-orange-500"
  },
  {
    title: "FlowML — Production MLOps Pipeline",
    description: "End-to-end MLOps pipeline with experiment tracking, data versioning, containerized training, and scalable deployment using Kubernetes.",
    year: "2023",
    tags: ["Python", "Docker", "Kubernetes", "DVC", "MLFlow"],
    dotColor: "bg-blue-400"
  },
  {
    title: "MediCore — Hospital Microservices System",
    description: "Enterprise-grade patient management system built with Java Spring Boot microservices. Features event-driven communication with Kafka, gRPC-based service interaction, API Gateway routing, and scalable deployment.",
    year: "2024",
    tags: ["Java", "Spring Boot", "Kafka", "gRPC", "PostgreSQL", "Docker"],
    dotColor: "bg-orange-300"
  }
];

export default function Projects() {
  return (
    <section id="work" className="max-w-5xl mx-auto px-4 md:px-8 py-16">
      <div className="mb-12">
        <p className="text-[11px] font-semibold tracking-widest text-muted uppercase mb-4">Selected Work</p>
        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Things I've built.</h2>
        <p className="text-foreground/70 text-[15px]">A handful of recent projects — shipped, used, and learned from.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <div key={idx} className="bg-card border border-border rounded-[24px] p-8 hover:shadow-sm transition-shadow group relative flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-2 text-[11px] font-medium text-muted font-mono">
                <span className={`w-1.5 h-1.5 rounded-full ${project.dotColor}`}></span>
                {project.year}
              </div>
              <a href="#" className="text-muted hover:text-foreground transition-colors">
                <FiExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
            
            <h3 className="font-serif text-2xl text-foreground mb-3">{project.title}</h3>
            <p className="text-[14px] text-foreground/70 leading-relaxed mb-8 flex-grow">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tags.map((tag, tIdx) => (
                <span key={tIdx} className="px-2.5 py-1 bg-[#F5F3EC] text-foreground/70 rounded-md text-[11px] font-medium font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
