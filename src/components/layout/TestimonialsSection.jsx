'use client';

import { useTestimonials } from '../../hooks/useTestimonials';
import Testimonials from '../Testimonials';

export default function TestimonialsSection({ theme }) {
  const { testimonials } = useTestimonials();

  return (
    <div id="testimonials" className="scroll-mt-20">
      <Testimonials testimonials={testimonials} theme={theme} />
    </div>
  );
}
