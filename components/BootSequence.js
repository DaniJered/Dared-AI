function BootSequence({ onComplete }) {
  const [stage, setStage] = React.useState(0);
  const [text, setText] = React.useState('');
  
  React.useEffect(() => {
    // Only run once per session
    if (sessionStorage.getItem('cyber_booted')) {
      onComplete();
      return;
    }
    
    let isSubscribed = true;
    const fullText = 'TRICKLE_OS_V2.0';
    
    const boot = async () => {
      // Typewriter effect
      for(let i=0; i<=fullText.length; i++) {
        if(!isSubscribed) return;
        setText(fullText.slice(0, i));
        if(window.cyberAudio) window.cyberAudio.playOscillator(1200 + Math.random()*200, 'square', 0.02, 0.05);
        await new Promise(r => setTimeout(r, 50));
      }
      
      await new Promise(r => setTimeout(r, 500));
      if(!isSubscribed) return;
      setStage(1); // Show progress
      
      await new Promise(r => setTimeout(r, 1000));
      if(!isSubscribed) return;
      setStage(2); // Shatter
      
      if(window.cyberAudio) window.cyberAudio.playOscillator(200, 'sawtooth', 0.5, 0.2, 50);
      await new Promise(r => setTimeout(r, 500));
      
      sessionStorage.setItem('cyber_booted', 'true');
      if(isSubscribed) onComplete();
    };
    
    boot();
    return () => isSubscribed = false;
  }, [onComplete]);

  if (sessionStorage.getItem('cyber_booted')) return null;

  return (
    <div className={`fixed inset-0 z-[99999] bg-[#030308] flex flex-col items-center justify-center font-mono transition-opacity duration-300 ${stage === 2 ? 'opacity-0 scale-110 blur-md' : 'opacity-100'}`}>
      <div className="text-[#FF0033] text-4xl md:text-6xl font-extrabold tracking-[0.5em] mb-8 relative">
        {text}<span className="animate-pulse">_</span>
        {stage === 2 && <div className="absolute inset-0 bg-white mix-blend-overlay animate-ping"></div>}
      </div>
      
      {stage >= 1 && (
        <div className="w-64 h-1 bg-[#8B0000] rounded-full overflow-hidden relative">
          <div className="absolute top-0 left-0 h-full bg-[#FF0033] shadow-[0_0_10px_#FF0033]" style={{
            animation: 'bootProgress 1s cubic-bezier(0.1, 0.7, 1.0, 0.1) forwards'
          }}></div>
        </div>
      )}
      
      <style>{`
        @keyframes bootProgress {
          0% { width: 0%; }
          40% { width: 30%; }
          60% { width: 40%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}