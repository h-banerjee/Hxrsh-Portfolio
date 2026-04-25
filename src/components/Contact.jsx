import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiArrowUpRight } from 'react-icons/fi';

export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-4 md:px-8 py-24">
      <div className="mb-12">
        <p className="text-[11px] font-semibold tracking-widest text-muted uppercase mb-4">Contact</p>
        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Let's build something.</h2>
        <p className="text-foreground/70 text-[15px] max-w-xl">
          If you've read this far, you might be interested in what I do. Reach out — I read everything.
        </p>
      </div>

      <div className="bg-card border border-border rounded-[24px] p-8 max-w-3xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border border-amber-200 bg-[#FFFDF8] flex items-center justify-center text-amber-500 font-serif text-2xl font-medium shrink-0">
               H
            </div>
            <div>
              <h3 className="font-serif text-xl text-foreground mb-1">Book a free intro call</h3>
              <p className="text-muted text-sm">hello@hxrsh.dev</p>
            </div>
          </div>
          
          <a href="mailto:hello@hxrsh.dev" className="px-6 py-3 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/90 transition-all flex items-center gap-2 w-fit">
            Say hello <FiArrowUpRight className="w-4 h-4" />
          </a>
        </div>
        
        <div className="flex gap-6 text-muted pt-8 border-t border-border">
          <a href="#" className="hover:text-foreground transition-colors"><FiGithub className="w-5 h-5" /></a>
          <a href="#" className="hover:text-foreground transition-colors"><FiTwitter className="w-5 h-5" /></a>
          <a href="#" className="hover:text-foreground transition-colors"><FiLinkedin className="w-5 h-5" /></a>
          <a href="mailto:hello@hxrsh.dev" className="hover:text-foreground transition-colors"><FiMail className="w-5 h-5" /></a>
        </div>
      </div>
    </section>
  );
}
