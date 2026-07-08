import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { SEOHead } from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { sendAuthEmail } from '@/lib/emailService';
import { getUserByEmail, calculateProfileCompletion } from '@/lib/users';

type AuthMode = 'login' | 'signup';

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signup, login, resetPassword, currentUser } = useAuth();
  const [mode, setMode] = useState<AuthMode>(location.state?.mode === 'signup' ? 'signup' : 'login');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // Redirect if already logged in
  if (currentUser) {
    navigate('/account', { replace: true });
    return null;
  }

  const handleForgotPassword = async () => {
    if (!formData.email) {
      toast({
        title: 'Enter your email',
        description: 'Please type your email address above, then click "Forgot password?" again.',
        variant: 'destructive',
      });
      return;
    }
    try {
      await resetPassword(formData.email);
      toast({
        title: 'Reset link sent',
        description: `Check ${formData.email} for a link to reset your password.`,
      });
    } catch (error: any) {
      toast({
        title: 'Could not send reset email',
        description: error?.message || 'Please check the email address and try again.',
        variant: 'destructive',
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast({
        title: 'Missing fields',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    if (mode === 'signup') {
      if (!formData.name) {
        toast({
          title: 'Name required',
          description: 'Please enter your name.',
          variant: 'destructive',
        });
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        toast({
          title: 'Password mismatch',
          description: 'Passwords do not match.',
          variant: 'destructive',
        });
        return;
      }
      if (formData.password.length < 6) {
        toast({
          title: 'Weak password',
          description: 'Password must be at least 6 characters.',
          variant: 'destructive',
        });
        return;
      }
    }

    setIsLoading(true);

    try {
      if (mode === 'signup') {
        await signup(formData.email, formData.password, formData.name);
        
        // Send signup welcome email
        const userData = await getUserByEmail(formData.email);
        const profileCompletion = userData ? calculateProfileCompletion(userData) : 0;
        
        sendAuthEmail({
          type: 'signup',
          email: formData.email,
          name: formData.name,
          profileCompletion,
        }).catch(err => console.error('Failed to send signup email:', err));
        
        toast({
          title: 'Account created!',
          description: 'Your account has been created. Welcome to aluune!',
        });
      } else {
        await login(formData.email, formData.password);
        
        // Send login notification email
        sendAuthEmail({
          type: 'login',
          email: formData.email,
          name: formData.name || 'Valued Customer',
        }).catch(err => console.error('Failed to send login email:', err));
        
        toast({
          title: 'Welcome back!',
          description: 'You have successfully logged in.',
        });
      }
      navigate('/account');
    } catch (error: any) {
      toast({
        title: 'Authentication Error',
        description: error.message || 'An error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const signupBenefits = [
    'Exclusive member discounts',
    'Early access to new products',
    'Earn rewards on every purchase',
    'Track orders easily',
  ];

  return (
    <PageLayout>
      <SEOHead
        title={mode === 'login' ? 'Login' : 'Sign Up'}
        description="Sign in to your aluune account or create a new one to access exclusive member benefits and track your orders."
      />

      <section className="py-12 md:py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-6xl mx-auto">
            {/* Left Side - Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="hidden lg:block"
            >
              <h1 className="font-serif text-3xl md:text-4xl mb-4">
                {mode === 'login' ? 'Welcome Back' : 'Join the aluune Family'}
              </h1>
              <p className="text-muted-foreground text-lg mb-8">
                {mode === 'login'
                  ? 'Sign in to access your account, track orders, and enjoy exclusive member benefits.'
                  : 'Create an account to unlock exclusive perks and start your skincare journey with us.'}
              </p>

              <div className="space-y-4">
                {signupBenefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 p-6 rounded-xl bg-secondary/50 border border-border">
                <p className="text-sm text-muted-foreground">
                  "aluune's sunscreens have completely transformed my skincare routine. The quality is unmatched!"
                </p>
                <p className="mt-3 font-medium text-sm">— Sarah M., Verified Customer</p>
              </div>
            </motion.div>

            {/* Right Side - Auth Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-soft">
                {/* Tab Switcher */}
                <div className="flex rounded-lg bg-muted p-1 mb-8">
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all ${mode === 'login'
                        ? 'bg-background shadow-sm text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                      }`}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all ${mode === 'signup'
                        ? 'bg-background shadow-sm text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                      }`}
                  >
                    Sign Up
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {mode === 'signup' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-2"
                    >
                      <label className="text-sm font-medium">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          name="name"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="pl-10"
                        />
                      </div>
                    </motion.div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {mode === 'signup' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-2"
                    >
                      <label className="text-sm font-medium">Confirm Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          name="confirmPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className="pl-10"
                        />
                      </div>
                    </motion.div>
                  )}

                  {mode === 'login' && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="text-sm text-primary hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full h-12"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        {mode === 'login' ? 'Signing in...' : 'Creating account...'}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        {mode === 'login' ? 'Sign In' : 'Create Account'}
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    )}
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t border-border text-center">
                  <p className="text-sm text-muted-foreground">
                    {mode === 'login' ? (
                      <>
                        Don't have an account?{' '}
                        <button
                          type="button"
                          onClick={() => setMode('signup')}
                          className="text-primary font-medium hover:underline"
                        >
                          Sign up
                        </button>
                      </>
                    ) : (
                      <>
                        Already have an account?{' '}
                        <button
                          type="button"
                          onClick={() => setMode('login')}
                          className="text-primary font-medium hover:underline"
                        >
                          Sign in
                        </button>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Mobile Benefits */}
              <div className="mt-8 lg:hidden">
                <h2 className="font-serif text-xl mb-4">Member Benefits</h2>
                <div className="grid grid-cols-2 gap-3">
                  {signupBenefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}