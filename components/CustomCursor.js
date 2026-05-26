function CustomCursor() {
  const cursorRef = React.useRef(null);
  const ringRef = React.useRef(null);

  React.useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        ringRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    
    const clickCursor = () => {
      if (ringRef.current) {
        ringRef.current.classList.remove('expand');
        void ringRef.current.offsetWidth; // trigger reflow
        ringRef.current.classList.add('expand');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('click', clickCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('click', clickCursor);
    };
  }, []);

  return (
    <>
      <style>{`
        body { cursor: none !important; }
        a, button, input, textarea { cursor: none !important; }
        .cyber-cursor {
          position: fixed; top: -10px; left: -10px; width: 20px; height: 20px;
          border: 1px solid #FF0033; border-radius: 50%;
          pointer-events: none; z-index: 10000;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.05s linear;
        }
        .cyber-cursor::after {
          content: ''; width: 4px; height: 4px; background: #FF4500; border-radius: 50%;
        }
        .cyber-ring {
          position: fixed; top: -20px; left: -20px; width: 40px; height: 40px;
          border: 1px dashed #FF0033; border-radius: 50%;
          pointer-events: none; z-index: 9999; opacity: 0;
        }
        .cyber-ring.expand {
          animation: ringExpand 0.4s ease-out forwards;
        }
        @keyframes ringExpand {
          0% { transform: scale(0.5); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
      <div ref={cursorRef} className="cyber-cursor"></div>
      <div ref={ringRef} className="cyber-ring"></div>
    </>
  );
}