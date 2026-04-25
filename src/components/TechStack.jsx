const stacks = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Next.js", "TanStack", "Tailwind CSS", "Framer Motion"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Hono", "tRPC", "Postgres", "Redis", "GraphQL"]
  },
  {
    category: "AI/ML",
    items: ["PyTorch", "LangGraph", "OpenAI", "Embeddings", "RAG", "Vision models"]
  },
  {
    category: "Tools & Infra",
    items: ["Cloudflare", "AWS", "Docker", "Terraform", "GitHub Actions", "Vitest"]
  }
];

export default function TechStack() {
  return (
    <section id="stack" className="max-w-5xl mx-auto px-4 md:px-8 py-16">
      <div className="mb-12">
        <p className="text-[11px] font-semibold tracking-widest text-muted uppercase mb-4">Tech Stack</p>
        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Tools I reach for.</h2>
        <p className="text-foreground/70 text-[15px]">Tools and technologies I work with to ship meaningful products.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stacks.map((stack, idx) => (
          <div key={idx} className="bg-card border border-border rounded-[24px] p-8 hover:shadow-sm transition-shadow">
            <h3 className="font-serif text-xl text-foreground mb-6">{stack.category}</h3>
            <div className="flex flex-wrap gap-2">
              {stack.items.map((item, iIdx) => (
                <span key={iIdx} className="px-3 py-1.5 bg-[#F5F3EC] text-foreground/80 rounded-md text-[12px] font-medium font-mono">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
