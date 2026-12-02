'use client';

import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Clock } from 'lucide-react';

export default function ProjectTimeline({ timeline }) {
  if (!timeline) return null;

  const { startDate, endDate, status } = timeline;

  const getStatusColor = () => {
    if (status === 'Completed' || status === 'Hoàn thành') {
      return 'bg-green-500/20 border-green-500/50 text-green-400';
    }
    if (status === 'In Progress' || status === 'Đang phát triển') {
      return 'bg-blue-500/20 border-blue-500/50 text-blue-400';
    }
    return 'bg-gray-500/20 border-gray-500/50 text-gray-400';
  };

  const getStatusIcon = () => {
    if (status === 'Completed' || status === 'Hoàn thành') {
      return <CheckCircle className="w-5 h-5" />;
    }
    if (status === 'In Progress' || status === 'Đang phát triển') {
      return <Clock className="w-5 h-5 animate-spin" />;
    }
    return <Calendar className="w-5 h-5" />;
  };

  return (
    <div className="space-y-6">
      {/* Timeline Container */}
      <div className="relative pl-8">
        {/* Vertical line */}
        <div className="absolute left-2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500" />

        {/* Start Date */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="absolute -left-2 top-1 w-5 h-5 rounded-full bg-blue-500 border-4 border-gray-900 dark:border-gray-950" />
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-1">
              <Calendar className="w-4 h-4 text-blue-500" />
              Ngày bắt đầu
            </div>
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{startDate}</p>
          </div>
        </motion.div>

        {/* End Date / Current */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className={`absolute -left-2 top-1 w-5 h-5 rounded-full border-4 border-gray-900 dark:border-gray-950 ${
            status === 'Completed' || status === 'Hoàn thành' ? 'bg-green-500' : 'bg-pink-500'
          }`} />
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-1">
              <Calendar className="w-4 h-4 text-pink-500" />
              Ngày kết thúc / Hiện tại
            </div>
            <p className="text-lg font-bold text-pink-600 dark:text-pink-400">{endDate}</p>
          </div>
        </motion.div>
      </div>

      {/* Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`flex items-center gap-2 px-4 py-3 rounded-lg border ${getStatusColor()}`}
      >
        {getStatusIcon()}
        <span className="font-semibold">{status}</span>
      </motion.div>

      {/* Duration Info */}
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 rounded-lg p-4 border border-blue-500/30 dark:border-blue-400/30">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          <span className="font-semibold">Khoảng thời gian dự án:</span> Từ {startDate} đến {endDate}
        </p>
      </div>
    </div>
  );
}
