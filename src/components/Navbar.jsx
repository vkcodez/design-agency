'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useDarkMode } from '../DarkModeContext';
import { useState } from 'react';

export default function Navbar() {
  const { isDark, toggleTheme } = useDarkMode();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-white/95 dark:bg-black/95 border-b border-gray-200 dark:border-gray-800"
      >
        {/* Logo */}
        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xl font-bold tracking-tight text-black dark:text-white hover:opacity-75 transition-opacity cursor-pointer"
        >
          Vkcodez.Agency
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600 dark:text-gray-400">
          <a href="#services" className="hover:text-black dark:hover:text-white transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-black dark:hover:text-white transition-colors">Portfolio</a>
          <a href="#contact" className="hover:text-black dark:hover:text-white transition-colors">Contact</a>
        </nav>

        {/* Right side: toggle + CTA */}
        <div className="flex items-center gap-3">

          {/* Dark/Light Mode Toggle Pill — desktop only */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 cursor-pointer select-none"
            style={{ minWidth: '100px', justifyContent: 'center' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-1.5 text-yellow-500"
                >
                  <Sun size={15} strokeWidth={2.5} />
                  <span className="text-xs font-semibold text-yellow-600 dark:text-yellow-400"></span>
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-1.5 text-gray-700"
                >
                  <Moon size={15} strokeWidth={2.5} />
                  <span className="text-xs font-semibold text-gray-600"></span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* CTA — desktop only */}
          <a
            href="#contact"
            className="hidden md:inline-block px-4 py-2 text-sm font-medium text-white dark:text-black bg-black dark:bg-white rounded-full hover:bg-gray-800 dark:hover:bg-gray-100"
          >
            Let's Talk
          </a>
        </div>
      </motion.header>

      {/* Mobile Hamburger — only visible below md */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-3.5 right-4 z-[60] md:hidden p-2.5 rounded-full bg-black dark:bg-white text-white dark:text-black shadow-lg hover:bg-gray-800 dark:hover:bg-gray-100 cursor-pointer"
        aria-label="Toggle mobile menu"
      >
        <AnimatePresence mode="wait" initial={false}>
          {mobileMenuOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={20} strokeWidth={2.5} />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu size={20} strokeWidth={2.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[55] md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed top-16 right-4 w-56 z-[60] bg-white dark:bg-zinc-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl overflow-hidden md:hidden"
          >
            <nav className="flex flex-col p-3 gap-1 text-sm font-medium text-gray-700 dark:text-gray-300">
              {['#services', '#portfolio', '#contact'].map((href) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white transition-colors capitalize"
                >
                  {href.replace('#', '')}
                </a>
              ))}

              <div className="h-px bg-gray-100 dark:bg-gray-800 my-1" />

              {/* Dark mode toggle inside mobile menu */}
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer w-full text-left"
              >
                {isDark ? (
                  <><Sun size={16} className="text-yellow-500" /><span className="text-yellow-600 dark:text-yellow-400 font-medium">Light Mode</span></>
                ) : (
                  <><Moon size={16} className="text-gray-500" /><span className="font-medium">Dark Mode</span></>
                )}
              </button>

              <div className="h-px bg-gray-100 dark:bg-gray-800 my-1" />

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mx-1 px-4 py-2.5 text-sm font-semibold text-white dark:text-black bg-black dark:bg-white rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors text-center"
              >
                Let's Talk
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
