'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-gray-200 dark:border-gray-800">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight mb-6 text-black dark:text-white">Let's build something exceptional.</h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-12">
            Have a project in mind? We'd love to hear about it. Drop us a message and we'll get back to you within 24 hours.
          </p>
          
          <div className="space-y-6 text-gray-700 dark:text-gray-300">
            <div>
              <span className="block text-sm font-medium text-black dark:text-white mb-1">Email</span>
              <a href="mailto:hello@vkcodez.agency" className="hover:text-black dark:hover:text-white transition-colors">hello@vkcodez.agency</a>
            </div>
            <div>
              <span className="block text-sm font-medium text-black dark:text-white mb-1">Location</span>
              <p>100 Agency Row, Suite 300<br/>San Francisco, CA 94107</p>
            </div>
          </div>
        </div>

        <div>
          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-12 border border-gray-200 dark:border-gray-800 rounded-3xl bg-gray-50 dark:bg-gray-900 flex flex-col items-center text-center"
            >
              <CheckCircle2 size={48} className="text-green-500 mb-6" />
              <h3 className="text-2xl font-semibold mb-4 text-black dark:text-white">Message Sent</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Thanks for reaching out! We've received your message and will be in touch shortly.
              </p>
            </motion.div>
          ) : (
            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:border-gray-400 dark:focus:border-gray-600 focus:bg-white dark:focus:bg-gray-800 text-black dark:text-white transition-colors"
                  placeholder="Jane Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:border-gray-400 dark:focus:border-gray-600 focus:bg-white dark:focus:bg-gray-800 text-black dark:text-white transition-colors"
                  placeholder="jane@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea 
                  id="message" 
                  required
                  rows={4}
                  className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:border-gray-400 dark:focus:border-gray-600 focus:bg-white dark:focus:bg-gray-800 text-black dark:text-white transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              
              <button 
                type="submit" 
                disabled={status === 'submitting'}
                className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-medium rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}
