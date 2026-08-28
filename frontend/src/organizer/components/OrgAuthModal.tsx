import React, { useState } from 'react';
import { Organization } from '../../types';
import { login, register } from '../../api/auth';
import { 
  Building2, 
  Lock, 
  Mail, 
  User, 
  Globe, 
  X, 
  CheckCircle2, 
  Shield
} from 'lucide-react';

interface OrgAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentOrg: Organization;
  onAuthSuccess: (org: Organization) => void;
}

export const OrgAuthModal: React.FC<OrgAuthModalProps> = ({
  isOpen,
  onClose,
  currentOrg,
  onAuthSuccess
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [orgName, setOrgName] = useState(currentOrg.name || 'Silicon Valley Tech Collective');
  const [ownerName, setOwnerName] = useState(currentOrg.name || 'Sarah Chen');
  const [email, setEmail] = useState(currentOrg.email);
  const [password, setPassword] = useState('');
  const [website, setWebsite] = useState(currentOrg.website );
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setErrorMsg('Enter a valid work email address.');
      return;
    }
    if (mode === 'register' && password.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (mode === 'register' && (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password))) {
      setErrorMsg('Password must include uppercase, lowercase, and a number.');
      return;
    }
    setIsSubmitting(true);

    try {
      const response = mode === 'register'
        ? await register({
            name: ownerName.trim(),
            email: normalizedEmail,
            password,
            organizationName: orgName.trim(),
          })
        : await login({ email: normalizedEmail, password });

      if (!response.organization) {
        throw new Error('This account has no organization configured.');
      }

      setSuccessMsg(
        mode === 'register'
          ? `Organization account "${response.organization.name}" successfully created & verified!`
          : `Welcome back, ${response.user.name}! Organizer console authenticated.`
      );

      setTimeout(() => {
        onAuthSuccess(response.organization as Organization);
        setSuccessMsg(null);
        onClose();
      }, 1000);
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Authentication failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 border-b border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-[#6366F1] to-[#818cf8] flex items-center justify-center text-white font-extrabold text-lg shadow-md">
              EP
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-white">
            {mode === 'login' ? 'Organizer Sign In' : 'Register Organization'}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Access summit ticketing, attendee manifests, and live box-office tools.
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {successMsg ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-emerald-900 text-base">Authentication Confirmed</h4>
              <p className="text-xs text-emerald-700">{successMsg}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {errorMsg && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {errorMsg}
                </p>
              )}
              {/* Tab Switcher */}
              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl mb-3">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Existing Organizer
                </button>
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    mode === 'register'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Create New Org
                </button>
              </div>

              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                      Organization / Company Name *
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        placeholder="e.g. Innovate Tech Collective"
                        className="w-full text-xs pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                      Primary Admin Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="e.g. Sarah Chen"
                        className="w-full text-xs pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                  Organizer Work Email *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="events@company.org"
                    className="w-full text-xs pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                  Security Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full text-xs pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    Official Website
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://company.org"
                      className="w-full text-xs pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                    />
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#6366F1] hover:bg-[#4f52c1] text-white font-bold text-xs py-3 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <Shield className="w-4 h-4" />
                  <span>{isSubmitting ? 'Connecting...' : mode === 'login' ? 'Sign In to Organizer Panel' : 'Create Verified Org Account'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
