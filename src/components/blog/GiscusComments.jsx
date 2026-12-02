'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

export default function GiscusComments({ slug, title }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create script element for Giscus
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    
    // Configure Giscus
    script.setAttribute('data-repo', 'atdav3/portfolio-tuanat');
    script.setAttribute('data-repo-id', 'R_kgDOLdHOXg');
    script.setAttribute('data-category', 'Blog Comments');
    script.setAttribute('data-category-id', 'DIC_kwDOLdHOXs4CeHKm');
    script.setAttribute('data-mapping', 'og:title');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'bottom');
    script.setAttribute('data-theme', 'preferred_color_scheme');
    script.setAttribute('data-lang', 'vi');
    script.setAttribute('data-loading', 'lazy');

    containerRef.current.appendChild(script);

    return () => {
      // Cleanup
      if (containerRef.current?.querySelector('.giscus')) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [slug, title]);

  return (
    <section className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare size={24} className="text-blue-600 dark:text-blue-400" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Bình luận
          </h3>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Chia sẻ ý kiến của bạn về bài viết này
        </p>
      </motion.div>

      {/* Giscus Container */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        ref={containerRef}
        className="giscus-container"
      />
    </section>
  );
}
