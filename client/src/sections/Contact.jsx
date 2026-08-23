import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import SocialLinks from '../components/SocialLinks';
import StatusBadge from '../components/StatusBadge';
import { HiMail, HiLocationMarker, HiPhone } from 'react-icons/hi';

const contactInfo = [
  {
    icon: <HiMail className="text-2xl" />,
    label: 'Email',
    value: 'kalaiselvikamalakanan@gmail.com',
    href: 'mailto:kalaiselvikamalakanan@gmail.com',
  },
  {
    icon: <HiPhone className="text-2xl" />,
    label: 'Phone',
    value: '+91 70100 12660',
    href: 'tel:+917010012660',
  },
  {
    icon: <HiLocationMarker className="text-2xl" />,
    label: 'Location',
    value: 'Chennai, Tamil Nadu, India',
    href: null,
  },
];

const validate = (name, value) => {
  switch (name) {
    case 'name':    return value.trim().length < 2 ? 'Name must be at least 2 characters' : '';
    case 'email':   return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Enter a valid email address' : '';
    case 'subject': return value.trim().length < 3 ? 'Subject is too short' : '';
    case 'message': return value.trim().length < 10 ? 'Message must be at least 10 characters' : '';
    default:        return '';
  }
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    if (import.meta.env.DEV) {
      await new Promise(r => setTimeout(r, 800));
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTouched({});
      setTimeout(() => setSubmitted(false), 5000);
      return;
    }

    const params = new URLSearchParams({
      'form-name': 'contact',
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      'bot-field': '',
    });

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      });
      if (!res.ok) throw new Error('Submit failed');
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTouched({});
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setSubmitError('Could not send message. Try emailing directly at kalaiselvikamalakanan@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `input-base ${touched[field] && errors[field] ? 'input-error' : touched[field] && !errors[field] ? 'input-success' : ''}`;

  return (
    <section id="contact" className="pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Get In Touch"
          subtitle="Have a project in mind? Let's work together to bring your ideas to life"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <StatusBadge className="mb-4" />
            <h3 className="text-2xl font-bold font-display text-gray-900 dark:text-white mb-6">
              Let's talk about your project
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision. Feel free to reach out through the form or contact
              me directly.
            </p>

            <div className="space-y-6 mb-8">
              {contactInfo.map((item) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-500">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-medium text-gray-900 dark:text-white hover:text-teal-500 dark:hover:text-teal-400 transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-medium text-gray-900 dark:text-white">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Follow me on</p>
              <SocialLinks size={24} />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="card"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>Don't fill this out: <input name="bot-field" /></label>
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={inputClass('name')}
                    placeholder="John Doe"
                  />
                  {touched.name && errors.name && (
                    <p className="mt-1 text-xs text-red-500" role="alert">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={inputClass('email')}
                    placeholder="john@example.com"
                  />
                  {touched.email && errors.email && (
                    <p className="mt-1 text-xs text-red-500" role="alert">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  className={inputClass('subject')}
                  placeholder="Project Inquiry"
                />
                {touched.subject && errors.subject && (
                  <p className="mt-1 text-xs text-red-500" role="alert">{errors.subject}</p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  rows={5}
                  className={`${inputClass('message')} resize-none`}
                  placeholder="Tell me about your project..."
                />
                {touched.message && errors.message && (
                  <p className="mt-1 text-xs text-red-500" role="alert">{errors.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </span>
                ) : submitted ? (
                  'Message Sent! ✓'
                ) : (
                  'Send Message'
                )}
              </motion.button>

              {submitError && (
                <p className="mt-3 text-sm text-red-500 text-center" role="alert">{submitError}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
