function LoginApp() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data, error: signInError } = await supabaseClient.auth.signInWithPassword({
        email,
        password,
      });
      
      if (signInError) throw signInError;
      window.location.href = 'dashboard.html';
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to log in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <CyberBackground />
      <Header />
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="glass-card p-10 w-full max-w-md shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF0033] to-transparent"></div>
          <h2 className="text-3xl font-extrabold mb-8 text-center text-white uppercase tracking-wider text-gradient-red">SYSTEM LOGIN</h2>
          {error && <div className="bg-red-900/30 border border-[#FF0033] text-red-400 p-3 rounded mb-6 text-sm flex items-center gap-2"><span className="icon-triangle-alert"></span>{error}</div>}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-[#FF4500] uppercase tracking-wider mb-2">Email_Address</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full bg-[#030308]/80 border border-[#8B0000] rounded-lg px-4 py-3 text-white focus:outline-none transition-colors" placeholder="user@mainframe.net" />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#FF4500] uppercase tracking-wider mb-2">Security_Key</label>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full bg-[#030308]/80 border border-[#8B0000] rounded-lg px-4 py-3 text-white focus:outline-none transition-colors" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-4 flex justify-center items-center gap-2 uppercase tracking-widest text-sm py-4">
              {loading ? <span className="icon-loader animate-spin text-xl"></span> : <span className="icon-wand text-xl"></span>}
              Authenticate
            </button>
          </form>
          <p className="mt-8 text-center text-[#a1a1aa] text-sm font-medium">
            New user sequence? <a href="signup.html" className="text-[#FF0033] hover:text-[#FF4500] hover:underline underline-offset-4">Initialize profile</a>
          </p>
        </div>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<LoginApp />);