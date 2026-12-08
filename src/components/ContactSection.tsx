import { useState } from 'react';
import { Phone, Mail, MapPin, Github, Linkedin, Send, Copy, Check, FileText } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { Button } from './ui/button';
import { toast } from 'sonner';
import emailjs from '@emailjs/browser';

const contactInfo = [
  {
    icon: Phone,
    iconStyle: 'bg-accent/10 text-accent',
    label: 'Phone',
    value: '+91 8109703612',
    href: 'tel:+918109703612',
  },
  {
    icon: Mail,
    iconStyle: 'bg-primary/10 text-primary',
    label: 'Email',
    value: 'kushagrasinghkushwah46@gmail.com',
    href: 'mailto:kushagrasinghkushwah46@gmail.com',
  },
  {
    icon: MapPin,
    iconStyle: 'bg-success/10 text-success',
    label: 'Location',
    value: 'Nagpur, Maharashtra',
    href: null,
  },
];

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/kushagrakushwah',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kushagrakushwah/',
  },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('kushagrasinghkushwah46@gmail.com');
      setCopiedEmail(true);
      toast.success('Email copied to clipboard!');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error('Unable to copy email automatically.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceId = 'service_3y09fr9';
    const templateId = 'template_gd3zdez';
    const publicKey = 'eanD110u6UAj65PYK';

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };

    emailjs
      .send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        toast.success('Message sent successfully!', {
          description: "I'll get back to you soon.",
        });
        setFormData({ name: '', email: '', message: '' });
      })
      .catch(() => {
        toast.error('Failed to send message.', {
          description: 'Please try again later or contact me directly via email.',
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="py-24 relative bg-secondary/20">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Get in Touch"
          title="Let's Build"
          highlight="Together"
          subtitle="Open to research collaborations, security engineering internships, and AI systems discussions."
        />

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Info Card */}
          <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                Contact Information
              </h3>

              <div className="space-y-4 mb-8">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 p-4 bg-background/60 border border-border/60 rounded-xl hover:border-primary/40 transition-colors"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.iconStyle}`}
                    >
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-body text-sm text-foreground hover:text-accent transition-colors break-words"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-body text-sm md:text-base text-foreground">
                          {item.value}
                        </p>
                      )}
                    </div>
                    {item.label === 'Email' && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="p-2 rounded-lg border border-border/70 text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors shrink-0"
                      >
                        {copiedEmail ? (
                          <Check className="w-4 h-4 text-success" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-heading text-sm font-semibold text-muted-foreground mb-4">
                  Profiles &amp; Resume
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-xl border border-border/70 bg-secondary/50 flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                  <a
                    href="/resume.pdf"
                    download="Kushagra_Singh_Kushwah_Resume.pdf"
                    className="h-11 px-4 rounded-xl border border-border/70 bg-secondary/50 flex items-center gap-2 font-heading text-xs font-semibold text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300"
                  >
                    <FileText className="w-4 h-4" />
                    Resume PDF
                  </a>
                </div>
              </div>
            </div>

            <div className="tricolour-line rounded-full mt-8 opacity-80" />
          </div>

          {/* Contact Form Card */}
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-heading text-sm font-medium text-foreground mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full h-11 bg-background border border-input rounded-md px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  placeholder="Kushagra Singh"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="block font-heading text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="user_email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full h-11 bg-background border border-input rounded-md px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  placeholder="you@company.com"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="block font-heading text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full bg-background border border-input rounded-md px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
                  placeholder="Share details about your project, role, or research collaboration..."
                  required
                  disabled={isSubmitting}
                />
              </div>

              <Button type="submit" variant="default" size="lg" className="w-full" disabled={isSubmitting}>
                <Send className="w-4 h-4" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
