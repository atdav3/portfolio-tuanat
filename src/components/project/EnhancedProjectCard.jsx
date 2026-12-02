'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink, Github, Image as ImageIcon, ChevronRight } from 'lucide-react';

export default function EnhancedProjectCard({
  project,
  index,
  onGalleryClick,
}) {
  const { id, name, tagline, description, technologies, features, category, gallery } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="h-full bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-300 hover:border-blue-500/50 dark:hover:border-blue-500/30">
        {/* Header with Category Badge */}
        <div className="relative h-48 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 dark:from-blue-900/30 dark:via-purple-900/30 dark:to-pink-900/30 flex items-center justify-center overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_25%,rgba(68,68,68,.2)_50%,transparent_50%,transparent_75%,rgba(68,68,68,.2)_75%,rgba(68,68,68,.2))] bg-[length:20px_20px]" />
          </div>

          {/* Category Badge */}
          {category && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="absolute top-4 left-4 px-3 py-1 bg-blue-500 text-white rounded-full text-xs font-semibold"
            >
              {category}
            </motion.div>
          )}

          {/* Gallery Badge */}
          {gallery && gallery.length > 0 && (
            <motion.button
              onClick={() => onGalleryClick()}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 text-white rounded-lg transition-all backdrop-blur-sm"
              title={`${gallery.length} ảnh`}
            >
              <ImageIcon size={20} />
            </motion.button>
          )}

          {/* Main Icon/Illustration */}
          <div className="text-6xl opacity-30 group-hover:opacity-50 transition-opacity">
            {getProjectIcon(category)}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col h-full">
          {/* Title */}
          <div className="mb-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {name}
            </h3>
            {tagline && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{tagline}</p>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
            {description}
          </p>

          {/* Features */}
          {features && features.length > 0 && (
            <div className="mb-4 space-y-2">
              {features.slice(0, 2).map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <ChevronRight size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Technologies */}
          {technologies && technologies.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {technologies.slice(0, 3).map((tech, idx) => (
                <span
                  key={idx}
                  className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > 3 && (
                <span className="inline-block px-2 py-1 text-xs font-semibold text-gray-600 dark:text-gray-400">
                  +{technologies.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="mt-auto flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
            <Link
              href={`/project/${id}`}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all group/btn"
            >
              Chi tiết
              <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
            </Link>

            {gallery && gallery.length > 0 && (
              <motion.button
                onClick={() => onGalleryClick()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-600 dark:text-purple-400 rounded-lg font-semibold transition-all"
                title="Xem bộ sưu tập"
              >
                <ImageIcon size={18} />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function getProjectIcon(category) {
  const icons = {
    'Frontend': '🎨',
    'Backend': '⚙️',
    'Full-stack': '🚀',
    'Design': '🎭',
    'Mobile': '📱',
    'Default': '💻',
  };
  return icons[category] || icons['Default'];
}
