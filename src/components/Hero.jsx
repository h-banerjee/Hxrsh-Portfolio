import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-4 md:px-8 pt-12 pb-24">
      {/* Banner */}
      <div className="relative w-full h-[300px] md:h-[400px] rounded-[32px] overflow-hidden mb-16 md:mb-24">
        <img 
          src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2000&auto=format&fit=crop" 
          alt="Desert dunes" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
          <h1 className="font-serif text-white/90 text-3xl md:text-5xl italic font-light tracking-wide">
            Build · Ship · Learn · Repeat
          </h1>
        </div>
        
        {/* Profile Circle Overlapping */}
        <div className="absolute -bottom-16 left-8 md:left-12">
          <div className="w-32 h-32 bg-background rounded-full p-2 border border-border flex items-center justify-center">
             <div className="w-full h-full rounded-full border border-amber-200 bg-[#FFFDF8] flex items-center justify-center text-amber-500 font-serif text-4xl font-medium">
               H
             </div>
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <div className="mt-20">
        <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-3 tracking-tight">Hxrsh</h2>
        <p className="text-muted font-medium mb-6">22 · Full-Stack Engineer · Researcher · Nerd</p>
        
        <div className="flex gap-4 mb-8 text-muted">
          <a href="#" className="hover:text-foreground transition-colors"><FiGithub className="w-5 h-5" /></a>
          <a href="#" className="hover:text-foreground transition-colors"><FiTwitter className="w-5 h-5" /></a>
          <a href="#" className="hover:text-foreground transition-colors"><FiLinkedin className="w-5 h-5" /></a>
          <a href="mailto:hello@hxrsh.dev" className="hover:text-foreground transition-colors"><FiMail className="w-5 h-5" /></a>
        </div>
        
        <p className="max-w-2xl text-[15px] leading-relaxed text-foreground/80 mb-10">
          <strong className="font-medium text-foreground">I build from scratch.</strong> frontend, backend, full-stack, and AI-powered applications end-to-end from UI/UX and deployment to continuous user feedback. I prioritize outcomes over buzzwords, focusing on products that deliver real value.
        </p>
        
        <div className="flex gap-4">
          <a href="#work" className="px-6 py-2.5 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/90 transition-all flex items-center gap-2">
            View work <span className="text-xl leading-none -mt-0.5">↗</span>
          </a>
          <a href="#contact" className="px-6 py-2.5 bg-transparent border border-border text-foreground text-sm font-medium rounded-full hover:bg-foreground/5 transition-all">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
