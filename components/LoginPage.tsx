
import React, { useState, useCallback } from 'react';
import { Eye, EyeOff, Bike, Leaf, ArrowRight } from 'lucide-react';

interface LoginPageProps {
  onSwitchToRegister: () => void;
}


const LoginPage: React.FC<LoginPageProps> = ({ onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    console.log('Logging in with:', { email, password });
    
    setTimeout(() => {
      setIsLoading(false);
      alert('Login successful! Welcome to VeloRent 🚲');
    }, 1500);
  }, [email, password]);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br from-white via-green-50 to-emerald-100 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-5%] w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-green-200/30 rounded-full blur-3xl animate-pulse"></div>

      <div className="w-full max-w-md z-10">
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/40 p-8 md:p-10 transform transition-all hover:shadow-emerald-900/10">
          
          

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Login Page</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-gray-900 placeholder:text-gray-400"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="relative">
              <div className="flex justify-between items-center mb-1.5 ml-1">
                <label htmlFor="password" className="text-sm font-semibold text-gray-700">
                  Password
                </label>
                <button type="button" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:underline">
                  Forgot password?
                </button>
              </div>
              <div className="relative group">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-gray-900 placeholder:text-gray-400"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 rounded-2xl bg-emerald-600 text-white font-bold text-lg shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group ${
                isLoading ? 'opacity-80 cursor-not-allowed' : ''
              }`}
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-4 text-gray-400 font-medium">or continue with</span>
            </div>
          </div>

          

          <p className="mt-8 text-center text-sm text-gray-500 font-medium">
            New to VeloRent?{' '}
            <button 
              onClick={onSwitchToRegister}
              className="text-emerald-600 font-bold hover:underline underline-offset-4 decoration-2"
            >
              Create an account
            </button>
          </p>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6 opacity-60">
          <p className="text-xs text-gray-500">&copy; 2024 VeloRent Inc.</p>
          <div className="flex gap-4">
            <button className="text-xs text-gray-500 hover:text-emerald-600 transition-colors">Privacy</button>
            <button className="text-xs text-gray-500 hover:text-emerald-600 transition-colors">Terms</button>
            <button className="text-xs text-gray-500 hover:text-emerald-600 transition-colors">Help</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
