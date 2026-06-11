import { useState, useEffect, memo, useCallback, useRef } from 'react';
import { z } from 'zod';
import { CheckCircle2, Clock, Loader2 } from 'lucide-react';
import Confetti from 'react-confetti';
import ParallaxWrapper from './ParallaxWrapper';
import ChapterHeader from './ChapterHeader';
import { SITE_CONTACT, mailtoHref } from '@/constants/site-contact';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email address').max(255, 'Email must be less than 255 characters'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(1000, 'Message must be less than 1000 characters')
});

// Get environment variables with fallbacks
const WEBHOOK_URL = import.meta.env.VITE_CONTACT_WEBHOOK_URL || '';
const API_KEY = import.meta.env.VITE_CONTACT_API_KEY || '';

const MAX_MESSAGES_PER_DAY = 5;
const RATE_LIMIT_STORAGE_KEY = 'contact:submissionsByDay';

function getTodayKey() {
  // Use the user's local day boundary
  return new Date().toISOString().slice(0, 10);
}

function readSubmissionCounts(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Record<string, number>;
  } catch {
    return {};
  }
}

function writeSubmissionCounts(counts: Record<string, number>) {
  try {
    window.localStorage.setItem(RATE_LIMIT_STORAGE_KEY, JSON.stringify(counts));
  } catch {
    // ignore storage errors (private mode, disabled storage, etc.)
  }
}

const Contact = memo(() => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [rateLimitRemaining, setRateLimitRemaining] = useState<number>(MAX_MESSAGES_PER_DAY);
  const [rateLimitHit, setRateLimitHit] = useState(false);
  const [windowSize, setWindowSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0
  }));
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initialize daily rate limit state
    const counts = readSubmissionCounts();
    const today = getTodayKey();
    const used = Math.max(0, counts[today] ?? 0);
    const remaining = Math.max(0, MAX_MESSAGES_PER_DAY - used);
    setRateLimitRemaining(remaining);
    setRateLimitHit(remaining <= 0);
    
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSubmitStatus(null);
    
    // Client-side rate limit (best-effort; server-side enforcement still recommended)
    try {
      const counts = readSubmissionCounts();
      const today = getTodayKey();
      const used = Math.max(0, counts[today] ?? 0);
      if (used >= MAX_MESSAGES_PER_DAY) {
        setRateLimitRemaining(0);
        setRateLimitHit(true);
        setSubmitStatus('error');
        return;
      }
      setRateLimitRemaining(Math.max(0, MAX_MESSAGES_PER_DAY - used));
      setRateLimitHit(false);
    } catch {
      // ignore
    }

    // Validate form data
    const result = contactSchema.safeParse(formData);
    
    if (!result.success) {
      const fieldErrors: { [key: string]: string } = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }
    
    // Check if webhook URL is configured
    if (!WEBHOOK_URL) {
      console.error('Contact webhook URL is not configured');
      setSubmitStatus('error');
      return;
    }
    
    // Cancel any ongoing request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    // Create new abort controller for this request
    abortControllerRef.current = new AbortController();
    setIsSubmitting(true);
    
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api': API_KEY,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          timestamp: new Date().toISOString(),
        }),
        signal: abortControllerRef.current.signal,
      });
      
      // Check if request was aborted
      if (abortControllerRef.current.signal.aborted) {
        return;
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      // Success
      setIsSubmitting(false);
      setSubmitStatus('success');
      setShowConfetti(true);

      // Increment daily submission count only on success
      if (typeof window !== 'undefined') {
        const counts = readSubmissionCounts();
        const today = getTodayKey();
        const used = Math.max(0, counts[today] ?? 0);
        const nextUsed = used + 1;
        counts[today] = nextUsed;
        writeSubmissionCounts(counts);
        const remaining = Math.max(0, MAX_MESSAGES_PER_DAY - nextUsed);
        setRateLimitRemaining(remaining);
        setRateLimitHit(remaining <= 0);
      }
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      });
      
      // Hide confetti and reset status after delay
      setTimeout(() => {
        setShowConfetti(false);
        setSubmitStatus(null);
      }, 5000);
      
    } catch (error) {
      // Don't set error state if request was aborted
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
      
      console.error('Error submitting contact form:', error);
      setIsSubmitting(false);
      setSubmitStatus('error');
    } finally {
      abortControllerRef.current = null;
    }
  }, [formData]);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return (
    <section id="contact" className="section-padding relative z-30 isolate overflow-hidden bg-background section-divider">
      {/* Confetti Effect */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
        />
      )}
      {/* Background decoration */}
      <div className="absolute right-1/3 top-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl -z-10"></div>
      <div className="absolute left-1/4 bottom-1/3 w-64 h-64 bg-indigo-500/5 rounded-full filter blur-2xl -z-10"></div>
      
      <div className="container mx-auto px-4">
        <ParallaxWrapper>
          <ChapterHeader
            chapterId="contact"
            title="Get in Touch"
            subtitle="Have a question or want to work together? Feel free to reach out!"
          />
        </ParallaxWrapper>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
          <ParallaxWrapper speed={0.3} className="glass-card rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-heading font-bold mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-muted-foreground mb-1">Location</p>
                <p className="font-medium">{SITE_CONTACT.locationShort}</p>
              </div>
              
              <div>
                <p className="text-muted-foreground mb-1">Email</p>
                <a href={mailtoHref()} className="font-medium text-accent hover:underline">
                  {SITE_CONTACT.email}
                </a>
              </div>
              
              <div>
                <p className="text-muted-foreground mb-1">Phone</p>
                <a href={`tel:${SITE_CONTACT.phoneTel}`} className="font-medium hover:text-accent transition-colors">
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </div>
              
              <div>
                <p className="text-muted-foreground mb-1">GitHub</p>
                <a 
                  href={SITE_CONTACT.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline"
                >
                  github.com/{SITE_CONTACT.githubHandle}
                </a>
              </div>
            </div>
          </ParallaxWrapper>
          
          <ParallaxWrapper speed={0.5} className="glass-card rounded-2xl p-6 md:p-8 lg:p-10">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-heading font-bold">Send me a message</h3>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Typically responds within 24 hours</span>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2 text-foreground">
                  Name <span className="text-destructive font-normal">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 rounded-lg border bg-background/50 backdrop-blur-sm focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                    errors.name ? 'border-destructive focus:border-destructive' : 'border-border focus:border-accent'
                  }`}
                  placeholder="John Doe"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-2 text-xs text-destructive flex items-center gap-1">
                    {errors.name}
                  </p>
                )}
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2 text-foreground">
                  Email <span className="text-destructive font-normal">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 rounded-lg border bg-background/50 backdrop-blur-sm focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                    errors.email ? 'border-destructive focus:border-destructive' : 'border-border focus:border-accent'
                  }`}
                  placeholder="john.doe@example.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-2 text-xs text-destructive flex items-center gap-1">
                    {errors.email}
                  </p>
                )}
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2 text-foreground">
                  Message <span className="text-destructive font-normal">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  rows={6}
                  className={`w-full px-4 py-3 rounded-lg border bg-background/50 backdrop-blur-sm focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed ${
                    errors.message ? 'border-destructive focus:border-destructive' : 'border-border focus:border-accent'
                  }`}
                  placeholder="Tell me about your project, collaboration opportunity, or any questions you have..."
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : 'message-help'}
                ></textarea>
                {errors.message && (
                  <p id="message-error" className="mt-2 text-xs text-destructive flex items-center gap-1">
                    {errors.message}
                  </p>
                )}
                <p id="message-help" className="mt-2 text-xs text-muted-foreground">
                  {formData.message.length}/1000 characters
                </p>
              </div>
              
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting || rateLimitHit}
                  className="w-full px-6 py-4 rounded-lg bg-gradient-to-r from-accent to-indigo-600 hover:from-accent/90 hover:to-indigo-600/90 text-white font-semibold transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:shadow-glow hover:scale-[1.02] active:scale-[0.98] focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : rateLimitHit ? (
                    <span>Daily limit reached</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <p className="mt-2 text-xs text-muted-foreground">
                  {rateLimitHit
                    ? `You've reached the daily limit (${MAX_MESSAGES_PER_DAY} messages). Please try again tomorrow.`
                    : `You can send up to ${MAX_MESSAGES_PER_DAY} messages per day. Remaining today: ${rateLimitRemaining}.`}
                </p>
                
                {submitStatus === 'success' && (
                  <div className="mt-4 p-4 rounded-lg bg-green-500/10 border border-green-500/20 flex items-start gap-3 animate-fade-in">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-green-500">Message sent successfully!</p>
                      <p className="text-xs text-muted-foreground mt-1">I'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="mt-4 p-4 rounded-lg bg-destructive/10 border border-destructive/20 animate-fade-in">
                    <p className="text-sm text-destructive">
                      {rateLimitHit
                        ? `Daily limit reached (${MAX_MESSAGES_PER_DAY} messages). Please try again tomorrow.`
                        : 'There was an error sending your message. Please try again or email me directly.'}
                    </p>
                  </div>
                )}
              </div>
            </form>
          </ParallaxWrapper>
        </div>
      </div>
    </section>
  );
});

Contact.displayName = 'Contact';

export default Contact;
