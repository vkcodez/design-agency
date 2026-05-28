'use client';

export default function Footer() {
  return (
    <footer className="py-8 px-6 md:px-12 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-700 dark:text-gray-300 transition-colors duration-300">
      <p className="text-black dark:text-white" suppressHydrationWarning>© {new Date().getFullYear()} Vkcodez.Agency. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">Twitter</a>
        <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">Instagram</a>
        <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">LinkedIn</a>
      </div>
    </footer>
  );
}
