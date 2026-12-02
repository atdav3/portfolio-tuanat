'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import ProjectFilter from './ProjectFilter';
import EnhancedProjectCard from './EnhancedProjectCard';
import ProjectGalleryModal from './ProjectGalleryModal';

export default function EnhancedProjectShowcase({ projects = [] }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTechnology, setSelectedTechnology] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [galleryModal, setGalleryModal] = useState({ isOpen: false, images: [], title: '' });

  // Extract unique values for filters
  const categories = useMemo(() => {
    return [...new Set(projects.map((p) => p.category).filter(Boolean))];
  }, [projects]);

  const technologies = useMemo(() => {
    const allTechs = projects.flatMap((p) => p.technologies || []);
    return [...new Set(allTechs)];
  }, [projects]);

  const years = useMemo(() => {
    const allYears = projects
      .map((p) => {
        if (p.timeline?.startDate) {
          return p.timeline.startDate.split('/')[1];
        }
        return null;
      })
      .filter(Boolean);
    return [...new Set(allYears)].sort().reverse();
  }, [projects]);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      let matches = true;

      // Category filter
      if (selectedCategory && project.category !== selectedCategory) {
        matches = false;
      }

      // Technology filter
      if (
        selectedTechnology &&
        (!project.technologies || !project.technologies.includes(selectedTechnology))
      ) {
        matches = false;
      }

      // Year filter
      if (selectedYear && project.timeline?.startDate) {
        const projectYear = project.timeline.startDate.split('/')[1];
        if (projectYear !== selectedYear) {
          matches = false;
        }
      }

      return matches;
    });
  }, [projects, selectedCategory, selectedTechnology, selectedYear]);

  const handleGalleryClick = (project) => {
    if (project.gallery && project.gallery.length > 0) {
      setGalleryModal({
        isOpen: true,
        images: project.gallery,
        title: project.name,
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Dự Án Nổi Bật
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Khám phá các dự án được chọn lọc kỹ lưỡng, hiển thị các kỹ năng và kinh nghiệm
        </p>
      </motion.div>

      {/* Filter Component */}
      {(categories.length > 0 || technologies.length > 0 || years.length > 0) && (
        <ProjectFilter
          categories={categories}
          technologies={technologies}
          years={years}
          selectedCategory={selectedCategory}
          selectedTechnology={selectedTechnology}
          selectedYear={selectedYear}
          onCategoryChange={setSelectedCategory}
          onTechnologyChange={setSelectedTechnology}
          onYearChange={setSelectedYear}
          onReset={() => {
            setSelectedCategory(null);
            setSelectedTechnology(null);
            setSelectedYear(null);
          }}
        />
      )}

      {/* Results Count */}
      {filteredProjects.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-gray-600 dark:text-gray-400"
        >
          Hiển thị <span className="font-semibold">{filteredProjects.length}</span> dự án
          {selectedCategory || selectedTechnology || selectedYear ? ' theo bộ lọc' : ''}
        </motion.p>
      )}

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <EnhancedProjectCard
              key={project.id}
              project={project}
              index={index}
              onGalleryClick={() => handleGalleryClick(project)}
            />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Không tìm thấy dự án phù hợp với bộ lọc của bạn.
          </p>
          <motion.button
            onClick={() => {
              setSelectedCategory(null);
              setSelectedTechnology(null);
              setSelectedYear(null);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all"
          >
            Xóa bộ lọc
          </motion.button>
        </motion.div>
      )}

      {/* Gallery Modal */}
      <ProjectGalleryModal
        isOpen={galleryModal.isOpen}
        onClose={() => setGalleryModal({ ...galleryModal, isOpen: false })}
        images={galleryModal.images}
        title={galleryModal.title}
      />
    </div>
  );
}
