'use client';

import { useProjects } from '@/hooks/useProjects';
import EnhancedProjectShowcase from '@/components/project/EnhancedProjectShowcase';
import { LoadingSpinner } from '@/components/ui/loading';
import { motion } from 'framer-motion';

export default function ProjectsPage() {
  const { projects, loading, error } = useProjects('vi');

  return (
    <div className="min-h-screen bg-white dark:bg-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Dự Án của Tôi
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Khám phá các dự án được lựa chọn kỹ lưỡng, hiển thị kỹ năng và kinh nghiệm
          </p>
        </motion.div>

        {/* Content */}
        {loading && (
          <div className="flex justify-center items-center h-96">
            <LoadingSpinner />
          </div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-6 py-4 rounded-lg"
          >
            <p className="font-semibold">Có lỗi xảy ra</p>
            <p className="text-sm">{error}</p>
          </motion.div>
        )}

        {!loading && !error && projects.length > 0 && (
          <EnhancedProjectShowcase projects={projects} />
        )}

        {!loading && !error && projects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Chưa có dự án nào để hiển thị.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
