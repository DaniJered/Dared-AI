function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  try {
    return (
      <header className="sticky top-0 z-50 w-full bg-[#030308]/60 backdrop-blur-2xl border-b border-[#8B0000]/50 shadow-[0_4px_30px_rgba(255,0,51,0.1)]" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#FF0033] to-transparent opacity-50"></div>
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.location.href='index.html'}>
              <div className="w-10 h-10 rounded-xl bg-[#030308] border border-[#FF0033] flex items-center justify-center group-hover:bg-[#FF0033] transition-colors duration-300 shadow-[0_0_15px_rgba(255,0,51,0.5)]">
                <span className="icon-cpu text-[#FF4500] text-xl group-hover:text-white group-hover:animate-spin"></span>
              </div>
              <span className="text-2xl font-extrabold tracking-widest text-white uppercase">Trickle<span className="text-[#FF0033]">_</span></span>
            </div>
            
            <nav className="hidden md:flex items-center gap-10">
              <a href="index.html#features" className="text-sm font-bold uppercase tracking-widest text-[#a1a1aa] hover:text-[#FF4500] transition-colors">Modules</a>
              <a href="dashboard.html" className="text-sm font-bold uppercase tracking-widest text-[#a1a1aa] hover:text-[#FF4500] transition-colors">Interface</a>
            </nav>

            <div className="hidden md:flex items-center gap-6">
              <a href="login.html" onClick={() => { if(window.cyberAudio) window.cyberAudio.click(); window.cyberAudio.whoosh(); }} className="text-sm font-bold uppercase tracking-widest text-[#a1a1aa] hover:text-white transition-colors">Uplink</a>
              <button onClick={() => { if(window.cyberAudio) window.cyberAudio.click(); window.cyberAudio.whoosh(); window.location.href='signup.html'; }} className="btn-primary text-sm uppercase tracking-widest">Execute</button>
            </div>

            <button 
              className="md:hidden p-2 text-[#FF4500] hover:text-[#FF0033]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className={`icon-${isMenuOpen ? 'x' : 'menu'} text-2xl`}></span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-[#8B0000] bg-[#030308]/95 backdrop-blur-xl">
            <div className="px-4 pt-4 pb-6 space-y-2">
              <a href="index.html#features" className="block px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-widest text-white hover:bg-[#FF0033]/10 border border-transparent hover:border-[#FF0033]">Modules</a>
              <a href="dashboard.html" className="block px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-widest text-white hover:bg-[#FF0033]/10 border border-transparent hover:border-[#FF0033]">Interface</a>
              <div className="mt-6 pt-6 border-t border-[#8B0000]/50 flex flex-col gap-4">
                <button onClick={() => window.location.href='login.html'} className="btn-secondary w-full justify-center text-sm uppercase tracking-widest">Uplink</button>
                <button onClick={() => window.location.href='signup.html'} className="btn-primary w-full justify-center text-sm uppercase tracking-widest">Execute</button>
              </div>
            </div>
          </div>
        )}
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}