function SignupApp() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if(!name || !email || !password) {
        throw new Error("All fields are required.");
      }
      const { data, error: signUpError } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          }
        }
      });
      if (signUpError) throw signUpError;
      
      window.location.href = 'dashboard.html';
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to sign up.');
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
          <h2 className="text-3xl font-extrabold mb-8 text-center text-white uppercase tracking-wider text-gradient-red">INITIALIZE PROFILE</h2>
          {error && <div className="bg-red-900/30 border border-[#FF0033] text-red-400 p-3 rounded mb-6 text-sm flex items-center gap-2"><span className="icon-triangle-alert"></span>{error}</div>}
          <form onSubmit={handleSignup} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-[#FF4500] uppercase tracking-wider mb-2">Operator_Name</label>
              <input type="text" value={name} onChange={e=>setName(e.target.value)} className="w-full bg-[#030308]/80 border border-[#8B0000] rounded-lg px-4 py-3 text-white focus:outline-none transition-colors" placeholder="Neo" />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#FF4500] uppercase tracking-wider mb-2">Email_Address</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full bg-[#030308]/80 border border-[#8B0000] rounded-lg px-4 py-3 text-white focus:outline-none transition-colors" placeholder="user@mainframe.net" />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#FF4500] uppercase tracking-wider mb-2">Security_Key</label>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full bg-[#030308]/80 border border-[#8B0000] rounded-lg px-4 py-3 text-white focus:outline-none transition-colors" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-4 flex justify-center items-center gap-2 uppercase tracking-widest text-sm py-4">
              {loading ? <span className="icon-loader animate-spin text-xl"></span> : <span className="icon-user-plus text-xl"></span>}
              Execute Creation
            </button>
          </form>
          <p className="mt-8 text-center text-[#a1a1aa] text-sm font-medium">
            System memory active? <a href="login.html" className="text-[#FF0033] hover:text-[#FF4500] hover:underline underline-offset-4">Return to login</a>
          </p>
        </div>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<SignupApp />);