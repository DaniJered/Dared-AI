function Hero() {
  try {
    return (
      <section className="relative pt-32 pb-40 overflow-hidden" data-name="hero" data-file="components/Hero.js">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF0033]/50 bg-[#030308]/60 backdrop-blur-sm mb-8 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-[#FF4500]"></span>
                <span className="text-xs font-mono text-[#FF4500] uppercase tracking-widest">System Online // v2.0.26</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white mb-8 leading-[1.1] uppercase glitch-text" data-text="Construct The Cyber Future">
              Construct The <br className="hidden md:block" />
              <span className="text-gradient-red drop-shadow-[0_0_20px_rgba(255,0,51,0.8)]">
                Cyber Future
              </span>
            </h1>
            <p className="mt-6 text-xl md:text-2xl text-[#a1a1aa] max-w-3xl mx-auto mb-12 leading-relaxed font-light">
              Deploy living applications with neural-net AI integration, embedded data-cores, and immediate hyperspace hosting. No dead code. Total control.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <button onClick={() => window.location.href='signup.html'} className="btn-primary w-full sm:w-auto text-lg px-10 py-5 flex items-center justify-center gap-3 uppercase tracking-widest">
                Initialize Run
                <span className="icon-arrow-right text-2xl group-hover:translate-x-2 transition-transform"></span>
              </button>
              <button className="btn-secondary w-full sm:w-auto text-lg px-10 py-5 flex items-center justify-center gap-3 uppercase tracking-widest">
                <span className="icon-circle-play text-2xl"></span>
                View Hologram
              </button>
            </div>
            
            <div className="mt-20 flex items-center justify-center gap-12 text-sm text-[#FFD700] font-mono tracking-widest uppercase opacity-80">
              <div className="flex items-center gap-3">
                <span className="icon-circle-check text-[#FF0033] text-xl animate-pulse"></span> Open Access
              </div>
              <div className="flex items-center gap-3">
                <span className="icon-circle-check text-[#FF0033] text-xl animate-pulse"></span> Instant Deploy
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}
