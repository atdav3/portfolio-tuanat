'use client';

import { Clock } from 'lucide-react';

export default function ReadingTime({ content }) {
  // Calculate reading time based on word count
  // Average reading speed: 200-250 words per minute
  const calculateReadingTime = (text) => {
    if (!text) return 0;
    
    // Remove markdown formatting
    const cleanText = text
      .replace(/#+\s/g, '')
      .replace(/\[.*?\]\(.*?\)/g, '')
      .replace(/[*_`~]/g, '')
      .replace(/!\[.*?\]\(.*?\)/g, '');
    
    const words = cleanText.trim().split(/\s+/).length;
    const readingTimeMinutes = Math.ceil(words / 200);
    
    return Math.max(1, readingTimeMinutes);
  };

  const readingTime = calculateReadingTime(content);

  return (
    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
      <Clock size={18} className="text-blue-500" />
      <span className="text-sm">
        {readingTime} phút đọc
      </span>
    </div>
  );
}
