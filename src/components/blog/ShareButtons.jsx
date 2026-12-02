'use client';

import { motion } from 'framer-motion';
import { Share2 } from 'lucide-react';

export default function ShareButtons({ title, slug, url }) {
  const fullUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  
  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(fullUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`,
    copy: null,
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      // Show toast notification
      alert('Liên kết đã được sao chép!');
    } catch {
      console.error('Failed to copy link');
    }
  };

  const buttons = [
    {
      name: 'Twitter',
      icon: '𝕏',
      url: shareLinks.twitter,
      color: 'hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20',
      label: 'Chia sẻ trên Twitter',
    },
    {
      name: 'LinkedIn',
      icon: 'in',
      url: shareLinks.linkedin,
      color: 'hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20',
      label: 'Chia sẻ trên LinkedIn',
    },
    {
      name: 'Facebook',
      icon: 'f',
      url: shareLinks.facebook,
      color: 'hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20',
      label: 'Chia sẻ trên Facebook',
    },
    {
      name: 'Copy',
      icon: '🔗',
      onClick: handleCopyLink,
      color: 'hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700/50 dark:hover:text-gray-300',
      label: 'Sao chép liên kết',
    },
  ];

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
        <Share2 size={18} />
        <span className="text-sm font-medium">Chia sẻ:</span>
      </div>

      <div className="flex gap-2">
        {buttons.map((button, idx) => (
          <motion.a
            key={button.name}
            href={button.url}
            onClick={(e) => {
              if (button.onClick) {
                e.preventDefault();
                button.onClick();
              } else if (button.url) {
                window.open(button.url, '_blank', 'width=600,height=400');
                e.preventDefault();
              }
            }}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`p-2 rounded-lg transition-all border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 ${button.color}`}
            title={button.label}
          >
            <span className="text-sm font-semibold">{button.icon}</span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
