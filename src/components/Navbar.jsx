export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-4 md:px-8 max-w-5xl mx-auto w-full relative z-10 bg-background/80 backdrop-blur-md sticky top-0">
      <div className="font-serif text-2xl font-medium tracking-tight">Hxrsh</div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-muted">
        <a href="#work" className="hover:text-foreground transition-colors">Work</a>
        <a href="#about" className="hover:text-foreground transition-colors">About</a>
        <a href="#stack" className="hover:text-foreground transition-colors">Stack</a>
        <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
      </div>
      <a href="#contact" className="px-5 py-2 text-sm font-medium border border-border rounded-full hover:bg-foreground hover:text-background transition-all">
        Let's talk
      </a>
    </nav>
  );
}
