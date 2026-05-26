function CanvasApp() {
  const [prompt, setPrompt] = React.useState('');
  const [htmlContent, setHtmlContent] = React.useState('&lt;div style="color:black; padding:20px; text-align:center; font-family:sans-serif;"&gt;&lt;h1&gt;Preview&lt;/h1&gt;&lt;p&gt;Generate something to see it here.&lt;/p&gt;&lt;/div&gt;');
  const [loading, setLoading] = React.useState(false);
  const [projectId, setProjectId] = React.useState(new URLSearchParams(window.location.search).get('id'));
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    supabaseClient.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        window.location.href = 'login.html';
      } else {
        setUser(session.user);
        if(projectId) {
          supabaseClient.from('project').select('*').eq('id', projectId).single().then(({ data, error }) => {
            if(data && data.HtmlContent) {
              setHtmlContent(data.HtmlContent);
            }
          }).catch(console.error);
        }
      }
    });
  }, [projectId]);

  const handleGenerate = async () => {
    if(!prompt) return;
    setLoading(true);
    try {
      const result = await generateWithGemini(prompt);
      setHtmlContent(result);
    } catch(e) {
      console.error(e);
      alert('Failed to generate.');
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    if(!user) return;
    try {
      const title = prompt.slice(0, 20) || 'AI App';
      const slug = 'app-' + Math.random().toString(36).substring(2, 9);
      
      if(projectId) {
        const { error } = await supabaseClient
          .from('project')
          .update({ HtmlContent: htmlContent })
          .eq('id', projectId);
        if(error) throw error;
        alert('Updated successfully!');
      } else {
        const { data, error } = await supabaseClient
          .from('project')
          .insert([{ Title: title, Slug: slug, HtmlContent: htmlContent, UserId: user.id }])
          .select()
          .single();
          
        if(error) throw error;
        setProjectId(data.id);
        window.history.pushState(null, '', `?id=${data.id}`);
        alert(`Published successfully! Slug: ${slug}`);
      }
    } catch(e) {
      console.error(e);
      alert('Failed to publish.');
    }
  };

  const handleExport = () => {
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'generated-app.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const [booted, setBooted] = React.useState(!!sessionStorage.getItem('cyber_booted'));

  return (
    <div className="flex flex-col h-screen">
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      <CustomCursor />
      <CyberBackground />
      <MatrixRain />
      <Header />
      <main className="flex-grow flex overflow-hidden relative z-10 p-4 gap-4">
        {/* Left Panel */}
        <div className="w-[30%] glass-card flex flex-col p-6 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FF0033] to-transparent"></div>
          <h2 className="text-2xl font-extrabold text-white mb-6 flex items-center gap-3 tracking-widest uppercase">
            <span className="icon-cpu text-[#FF0033] animate-pulse text-3xl"></span> NEURAL<span className="text-gradient-red">_PROMPT</span>
          </h2>
          <div className="relative flex-grow mb-6 group">
            <textarea 
              value={prompt} 
              onChange={e=>setPrompt(e.target.value)}
              className="w-full h-full bg-[#030308]/80 border border-[#8B0000] rounded-xl p-5 text-[#FF4500] font-mono resize-none focus:outline-none focus:border-[#FF0033] focus:shadow-[0_0_20px_rgba(255,0,51,0.4)] transition-all duration-300"
              placeholder=">> Enter command sequence..."
            ></textarea>
            <div className="absolute inset-0 border border-[#FF0033] rounded-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 shadow-[inset_0_0_15px_rgba(255,0,51,0.2)]"></div>
          </div>
          <div className="flex flex-col gap-4 mt-auto">
            <button onClick={handleGenerate} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-3 py-4 uppercase tracking-widest text-sm">
              {loading ? (
                <><span className="icon-loader animate-spin text-xl"></span> COMPILING...</>
              ) : (
                <><span className="icon-wand-sparkles text-xl"></span> INITIALIZE GENERATION</>
              )}
            </button>
            <div className="grid grid-cols-2 gap-4">
               <button onClick={handlePublish} className="btn-secondary w-full flex justify-center items-center gap-2 text-xs py-3 uppercase">
                 <span className="icon-cloud-upload text-lg"></span> COMMIT
               </button>
               <button onClick={handleExport} className="btn-secondary w-full flex justify-center items-center gap-2 text-xs py-3 uppercase">
                 <span className="icon-file-download text-lg"></span> EXTRACT
               </button>
            </div>
          </div>
        </div>
        
        {/* Animated Divider */}
        <div className="w-1 bg-[#8B0000] relative flex flex-col items-center justify-center mx-2 rounded-full overflow-hidden">
            <div className="w-full h-32 bg-[#FF0033] rounded-full shadow-[0_0_20px_#FF0033] animate-pulse"></div>
        </div>

        {/* Right Panel */}
        <div className="w-full bg-[#030308] relative rounded-2xl overflow-hidden border border-[#8B0000] shadow-[0_0_40px_rgba(255,0,51,0.2)]">
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(255,0,51,0.15)] z-10 border border-[#FF0033]/20 rounded-2xl"></div>
          <iframe srcDoc={htmlContent} className="w-full h-full border-none relative z-0 bg-white"></iframe>
          <div className="absolute top-4 right-4 bg-[#FF0033]/20 border border-[#FF0033] text-[#FF4500] text-xs px-4 py-2 font-mono uppercase tracking-widest rounded-md backdrop-blur-md animate-pulse z-20 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF0033] animate-ping"></span>
            Live Feed
          </div>
        </div>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CanvasApp />);
