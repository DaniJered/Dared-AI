function DashboardApp() {
  const [projects, setProjects] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    supabaseClient.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        window.location.href = 'login.html';
      } else {
        setUser(session.user);
        loadProjects(session.user.id);
      }
    });
  }, []);

  const loadProjects = async (userId) => {
    try {
      const { data, error } = await supabaseClient
        .from('project')
        .select('*')
        .eq('UserId', userId)
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setProjects(data || []);
    } catch(e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const [booted, setBooted] = React.useState(!!sessionStorage.getItem('cyber_booted'));

  return (
    <div className="flex flex-col min-h-screen">
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      <CustomCursor />
      <CyberBackground />
      <MatrixRain />
      <Header />
      <main className="flex-grow container mx-auto px-4 py-12 max-w-6xl relative z-10">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-extrabold text-white tracking-tight uppercase flex items-center gap-4">
            <span className="icon-cpu text-[#FF0033] animate-pulse"></span>
            System <span className="text-gradient-red">Records</span>
          </h1>
          <button onClick={() => window.location.href='canvas.html'} className="btn-primary flex items-center gap-2 tracking-widest uppercase text-sm">
            <span className="icon-plus"></span> Initialize Run
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center p-20"><span className="icon-loader animate-spin text-5xl text-[#FF0033]"></span></div>
        ) : projects.length === 0 ? (
          <div className="text-center py-32 glass-card">
            <span className="icon-folder text-6xl text-[#8B0000] mb-6 block animate-bounce"></span>
            <h3 className="text-2xl font-bold text-white mb-3 tracking-widest uppercase">Void Detected</h3>
            <p className="text-[#a1a1aa] mb-8 max-w-md mx-auto">No executable records found in the database. Construct a new framework sequence to begin.</p>
            <button onClick={() => window.location.href='canvas.html'} className="btn-primary uppercase tracking-widest">Execute Canvas</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map(p => (
              <Card3D key={p.id} className="glass-card p-8 cursor-pointer group overflow-hidden" onClick={() => { if(window.cyberAudio) window.cyberAudio.click(); window.location.href=`canvas.html?id=${p.id}`; }}>
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#FF0033] opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500 rounded-full pointer-events-none"></div>
                <div className="w-12 h-12 bg-[#030308] border border-[#8B0000] rounded-xl flex items-center justify-center mb-6 group-hover:border-[#FF0033] transition-colors duration-300">
                  <span className="icon-layout text-[#FF4500] text-xl group-hover:text-[#FF0033] animate-pulse transition-colors"></span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 truncate relative z-10">{p.Title || 'Untitled_Sequence'}</h3>
                <div className="flex items-center gap-2 relative z-10">
                  <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-ping" style={{animationDuration:'2s'}}></span>
                  <p className="text-xs text-[#a1a1aa] font-mono truncate">ID: {p.Slug || 'N/A'}</p>
                </div>
              </Card3D>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<DashboardApp />);