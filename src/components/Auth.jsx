import React, { useState } from 'react';
import axios from 'axios';
import { X, Loader2 } from 'lucide-react';

const Auth = ({ mode, onClose, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(mode === 'signin');
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const endpoint = isLogin ? '/api/signin' : '/api/signup';
    try {
      const res = await axios.post(`http://johnson.alwaysdata.net${endpoint}`, formData);
      onAuthSuccess(res.data.user); // Passes user data back to App.jsx
    } catch (err) {
      setError(err.response?.data?.error || "Connection failure.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
      <div className="bg-[#0a0a0c] border border-white/10 w-full max-w-md rounded-[2.5rem] p-10 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white"><X /></button>
        
        <h2 className="text-3xl font-black text-white uppercase mb-2">
          {isLogin ? 'Neural Sync' : 'Create Profile'}
        </h2>
        <p className="text-gray-500 text-xs uppercase tracking-widest mb-8">Enter your credentials to proceed.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input 
              type="text" placeholder="USERNAME" required
              className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-nexus-blue"
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          )}
          <input 
            type="email" placeholder="EMAIL ADDRESS" required
            className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-nexus-blue"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" placeholder="PASSWORD" required
            className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-nexus-blue"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          
          {error && <p className="text-red-500 text-[10px] uppercase font-bold">{error}</p>}

          <button 
            type="submit" disabled={loading}
            className="w-full bg-nexus-blue text-black font-black py-4 rounded-xl uppercase tracking-widest hover:scale-[1.02] transition-all flex justify-center"
          >
            {loading ? <Loader2 className="animate-spin" /> : (isLogin ? 'Sign In' : 'Sign Up')}
          </button>
        </form>

        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="w-full mt-6 text-[10px] text-gray-500 uppercase tracking-widest font-bold hover:text-white transition-colors"
        >
          {isLogin ? "New user? Create an account" : "Already have an account? Sign In"}
        </button>
      </div>
    </div>
  );
};

export default Auth;