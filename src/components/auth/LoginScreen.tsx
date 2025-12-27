import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { UserCircle, Mail, Lock, ShieldCheck, ArrowRight, AlertCircle, Loader2, Zap } from 'lucide-react';
import { Button } from '../common/UIComponents';

export const LoginScreen: React.FC = () => {
  const { login } = useApp();
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState<Role>('EMPLOYEE');
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const EMAIL_DOMAIN = '@odoo.com';

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Name is required.';
    if (!email.trim()) newErrors.email = 'Email is required.';
    else if (!email.toLowerCase().endsWith(EMAIL_DOMAIN)) newErrors.email = `Use an ${EMAIL_DOMAIN} email.`;
    if (!password) newErrors.password = 'Password is required.';
    if (isSignup && password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setTimeout(() => { setIsLoading(false); login(name, email, role); }, 1000);
  };

  const handleDemoFill = () => {
    if (role === 'EMPLOYEE') {
      setName('Alice Johnson'); setEmail('alice@odoo.com'); setPassword('password123');
    } else {
      setName('Bob Smith'); setEmail('bob@odoo.com'); setPassword('password123');
    }
    setErrors({});
  };

  const toggleMode = (mode: boolean) => { setIsSignup(mode); setErrors({}); setName(''); setEmail(''); setPassword(''); setConfirmPassword(''); };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Brand / Visuals */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#094715] overflow-hidden">
        {/* Subtle texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        
        {/* Abstract shapes in varied greens */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#0c5c1c] rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#06320e] rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>

        <div className="relative z-10 flex flex-col justify-center px-16 text-white h-full">
            <div className="mb-8 p-4 bg-white/10 backdrop-blur-lg rounded-2xl w-fit border border-white/20 shadow-2xl">
                <Zap size={40} className="text-white fill-white" />
            </div>
            <h1 className="text-6xl font-bold mb-6 tracking-tight leading-tight">
                GearGuard <br/> <span className="text-white/80">Enterprise</span>
            </h1>
            <p className="text-xl text-green-100 max-w-lg leading-relaxed">
                The ultimate maintenance tracking system. Seamlessly connect equipment, teams, and requests in one intelligent platform.
            </p>
            
            <div className="mt-12 flex gap-4">
                <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full bg-[#06320e] border-2 border-[#094715] flex items-center justify-center text-xs font-bold">
                            {['A','B','C','D'][i-1]}
                        </div>
                    ))}
                </div>
                <div className="flex flex-col justify-center">
                    <span className="font-bold text-sm">Trusted by Odoo Teams</span>
                    <span className="text-xs text-green-200">Join the workspace</span>
                </div>
            </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md">
            <div className="lg:hidden mb-8 text-center">
                 <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#094715] text-white mb-4 shadow-lg">
                     <span className="font-bold text-2xl">G</span>
                 </div>
                 <h2 className="text-2xl font-bold text-black">GearGuard</h2>
            </div>

            <div className="bg-gray-100 p-1 rounded-2xl mb-8 inline-flex w-full">
                <button onClick={() => toggleMode(false)} className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all ${!isSignup ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-black'}`}>Log In</button>
                <button onClick={() => toggleMode(true)} className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all ${isSignup ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-black'}`}>Sign Up</button>
            </div>

            <div className="mb-6">
                <h2 className="text-3xl font-bold text-black mb-2">{isSignup ? 'Create an account' : 'Welcome back'}</h2>
                <p className="text-gray-500">Please enter your details to access the portal.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Role Selector */}
                <div className="grid grid-cols-2 gap-4">
                    <div 
                        onClick={() => setRole('EMPLOYEE')}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${role === 'EMPLOYEE' ? 'border-[#094715] bg-[#094715]/5' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                        <UserCircle className={role === 'EMPLOYEE' ? 'text-[#094715]' : 'text-gray-400'} />
                        <span className={`text-sm font-bold ${role === 'EMPLOYEE' ? 'text-[#094715]' : 'text-gray-500'}`}>Employee</span>
                    </div>
                    <div 
                        onClick={() => setRole('TECHNICIAN')}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${role === 'TECHNICIAN' ? 'border-[#094715] bg-[#094715]/5' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                        <ShieldCheck className={role === 'TECHNICIAN' ? 'text-[#094715]' : 'text-gray-400'} />
                        <span className={`text-sm font-bold ${role === 'TECHNICIAN' ? 'text-[#094715]' : 'text-gray-500'}`}>Technician</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700">Full Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#094715] focus:border-transparent outline-none transition-all" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} />
                        {errors.name && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.name}</p>}
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700">Email Address</label>
                        <input type="email" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#094715] focus:border-transparent outline-none transition-all" placeholder="name@odoo.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                        {errors.email && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.email}</p>}
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700">Password</label>
                        <input type="password" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#094715] focus:border-transparent outline-none transition-all" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                        {errors.password && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.password}</p>}
                    </div>
                    
                    {isSignup && (
                         <div className="space-y-1">
                            <label className="text-sm font-semibold text-gray-700">Confirm Password</label>
                            <input type="password" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#094715] focus:border-transparent outline-none transition-all" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                            {errors.confirmPassword && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.confirmPassword}</p>}
                        </div>
                    )}
                </div>

                <Button type="submit" className="w-full py-3.5 text-base shadow-xl" disabled={isLoading}>
                    {isLoading ? <span className="flex items-center justify-center gap-2"><Loader2 className="animate-spin" /> Accessing...</span> : (isSignup ? 'Create Account' : 'Sign In')}
                </Button>

                {!isSignup && (
                    <div className="pt-4 text-center">
                        <button type="button" onClick={handleDemoFill} className="text-sm text-gray-400 hover:text-[#094715] font-medium transition-colors">
                            Autofill Demo for {role === 'EMPLOYEE' ? 'Alice (Employee)' : 'Bob (Technician)'}
                        </button>
                    </div>
                )}
            </form>
        </div>
      </div>
    </div>
  );
};