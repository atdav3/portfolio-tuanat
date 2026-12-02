'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import Image from 'next/image';

export default function Testimonials({ testimonials = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!testimonials || testimonials.length === 0) return null;

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = testimonials[currentIndex];

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={`${
              i < rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Đánh giá từ Khách hàng
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Những lời khuyên từ các dự án và hợp tác thành công
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-200 dark:border-gray-700"
            >
              {/* Quote Icon */}
              <div className="mb-6 flex gap-2">
                <Quote className="text-blue-500 w-10 h-10" />
              </div>

              {/* Message */}
              <p className="text-xl text-gray-700 dark:text-gray-200 mb-8 leading-relaxed italic">
                "{currentTestimonial.message}"
              </p>

              {/* Rating */}
              {currentTestimonial.rating && (
                <div className="mb-6">
                  {renderStars(currentTestimonial.rating)}
                </div>
              )}

              {/* Author Info */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                {currentTestimonial.avatar && (
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                      {currentTestimonial.avatar.startsWith('http') ? (
                        <img
                          src={currentTestimonial.avatar}
                          alt={currentTestimonial.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-white font-bold text-lg">
                          {currentTestimonial.avatar}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Author Details */}
                <div className="flex-1">
                  <p className="font-bold text-gray-900 dark:text-white">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {currentTestimonial.role}
                  </p>
                  {currentTestimonial.company && (
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold">
                      {currentTestimonial.company}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          {testimonials.length > 1 && (
            <>
              <motion.button
                onClick={goToPrevious}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="absolute -left-6 md:-left-12 top-1/2 -translate-y-1/2 p-2 md:p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl text-gray-900 dark:text-white transition-all border border-gray-200 dark:border-gray-700 hover:border-blue-500"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </motion.button>

              <motion.button
                onClick={goToNext}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="absolute -right-6 md:-right-12 top-1/2 -translate-y-1/2 p-2 md:p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl text-gray-900 dark:text-white transition-all border border-gray-200 dark:border-gray-700 hover:border-blue-500"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </motion.button>
            </>
          )}
        </div>

        {/* Dots / Progress Indicators */}
        {testimonials.length > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`transition-all rounded-full ${
                  idx === currentIndex
                    ? 'bg-blue-600 w-3 h-3'
                    : 'bg-gray-400 dark:bg-gray-600 w-2 h-2 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Counter */}
        {testimonials.length > 1 && (
          <div className="text-center mt-6 text-sm text-gray-600 dark:text-gray-400">
            {currentIndex + 1} / {testimonials.length}
          </div>
        )}
      </div>
    </section>
  );
}
