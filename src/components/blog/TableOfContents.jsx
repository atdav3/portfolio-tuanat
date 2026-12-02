'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu } from 'lucide-react';

export default function TableOfContents({ content }) {
  const [headings, setHeadings] = useState([]);
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Extract headings from markdown content or DOM
    const extractHeadings = () => {
      // Try to get headings from rendered DOM first
      const domHeadings = Array.from(document.querySelectorAll('h2, h3, h4')).map((heading) => ({
        id: heading.id || heading.innerText.toLowerCase().replace(/\s+/g, '-'),
        text: heading.innerText,
        level: parseInt(heading.tagName[1]),
      }));

      if (domHeadings.length > 0) {
        setHeadings(domHeadings);
        return;
      }

      // Fallback: parse markdown content
      if (!content) return;

      const lines = content.split('\n');
      const extractedHeadings = [];

      lines.forEach((line) => {
        const match = line.match(/^(#{2,4})\s+(.+)$/);
        if (match) {
          const level = match[1].length;
          const text = match[2];
          const id = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

          extractedHeadings.push({ id, text, level });
        }
      });

      setHeadings(extractedHeadings);
    };

    extractHeadings();

    // Set up intersection observer for active heading
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -66%' }
    );

    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [content]);

  if (headings.length === 0) return null;

  const handleClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <aside className="mb-8">
      {/* Mobile: Collapsible */}
      <div className="md:hidden">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center gap-2 px-4 py-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-left"
        >
          <Menu size={20} className="text-blue-600 dark:text-blue-400" />
          <span className="font-semibold text-gray-900 dark:text-white flex-1">Mục lục</span>
          <ChevronDown
            size={20}
            className={`text-gray-600 dark:text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 bg-white dark:bg-gray-800 border border-blue-200 dark:border-blue-800 rounded-lg overflow-hidden"
            >
              <nav className="p-4 space-y-2">
                {headings.map(({ id, text, level }) => (
                  <motion.button
                    key={id}
                    onClick={() => handleClick(id)}
                    className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                      activeId === id
                        ? 'bg-blue-500 text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                    style={{ paddingLeft: `${(level - 2) * 16 + 12}px` }}
                  >
                    <span className="text-sm">{text}</span>
                  </motion.button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop: Sticky sidebar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="hidden md:block sticky top-24 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800"
      >
        <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Menu size={18} className="text-blue-600 dark:text-blue-400" />
          Mục lục
        </h3>

        <nav className="space-y-2">
          {headings.map(({ id, text, level }) => (
            <motion.button
              key={id}
              onClick={() => handleClick(id)}
              whileHover={{ x: 4 }}
              className={`block w-full text-left px-3 py-2 rounded-lg transition-all text-sm ${
                activeId === id
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white/50 dark:hover:bg-gray-700/50'
              }`}
              style={{ paddingLeft: `${(level - 2) * 12 + 12}px` }}
            >
              <span className="line-clamp-2">{text}</span>
            </motion.button>
          ))}
        </nav>
      </motion.div>
    </aside>
  );
}
