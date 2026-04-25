export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-4 md:px-8 py-24">
      <div className="mb-12">
        <p className="text-[11px] font-semibold tracking-widest text-muted uppercase mb-4">About</p>
        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">A builder at heart.</h2>
      </div>
      
      <div className="max-w-3xl space-y-6 text-[15px] leading-relaxed text-foreground/80">
        <p>
          I'm Hxrsh — a full-stack engineer who likes shipping the whole thing. From the first wireframe to the last deploy log, I enjoy owning the loop and tightening it on every iteration.
        </p>
        <p>
          I lean toward small, sharp tools and quietly opinionated interfaces. I care about typography, latency, and the second-time experience — the parts of software that only show up after you've used it for a week.
        </p>
        <p>
          Lately I'm building with TypeScript, Postgres, and a healthy amount of LLM glue. Always learning. Always one repo deeper.
        </p>
      </div>
    </section>
  );
}
