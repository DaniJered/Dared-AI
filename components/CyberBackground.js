function CyberBackground() {
  React.useEffect(() => {
    const handleClick = (e) => {
      const ripple = document.createElement('div');
      ripple.className = 'fixed w-4 h-4 bg-[#FF0033] rounded-full pointer-events-none mix-blend-screen z-[9999]';
      ripple.style.left = e.clientX - 8 + 'px';
      ripple.style.top = e.clientY - 8 + 'px';
      ripple.style.animation = 'ripple 0.6s ease-out forwards';
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-10]">
      <style>{`
        @keyframes ripple { 0% { transform: scale(1); opacity: 0.8; } 100% { transform: scale(25); opacity: 0; } }
      `}</style>
      <div className="page-transition"></div>
      <div className="absolute inset-0 bg-lava"></div>
      <div className="absolute inset-0 opacity-[0.05]" style={{
        backgroundImage: 'linear-gradient(#E2E8F0 1px, transparent 1px), linear-gradient(90deg, #E2E8F0 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        transform: 'perspective(600px) rotateX(60deg) scale(2.5) translateY(-50%)',
        transformOrigin: 'top center'
      }}></div>
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#FF0033] rounded-full blur-[150px] opacity-20 animate-pulse" style={{animationDuration: '3s'}}></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#FF4500] rounded-full blur-[180px] opacity-10 animate-pulse" style={{animationDuration: '5s'}}></div>
    </div>
  );
}