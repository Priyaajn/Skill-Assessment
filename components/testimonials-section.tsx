"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

type Testimonial = { id: number; name: string; title: string; quote: string; image: string };
const testimonials: Testimonial[] = [
  { id: 1, name: "Jennifer Cooper", title: "Startup Founder, TechFlow", quote: "SkillKwiz has transformed our hiring process. The detailed skill reports give us confidence in every hiring decision.", image: "/images/homepage/5.png" },
  { id: 2, name: "Michael Donovan", title: "HR Director, Global Systems", quote: "The comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.", image: "/images/homepage/6.png" },
  { id: 3, name: "Sarah Johnson", title: "Talent Acquisition, InnovateTech", quote: "The flexibility of the platform is what sets it apart. Detailed reports help us make data-driven hiring decisions.", image: "/images/homepage/7.png" },
  { id: 4, name: "David Chen", title: "CTO, FutureTech Solutions", quote: "The technical assessments help us identify candidates with the right skills and save valuable interview time.", image: "/images/homepage/5.png" },
  { id: 5, name: "Emily Rodriguez", title: "Recruiting Manager, Innovate Inc", quote: "The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.", image: "/images/homepage/6.png" },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const previous = (activeIndex - 1 + testimonials.length) % testimonials.length;
  const next = (activeIndex + 1) % testimonials.length;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % testimonials.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const visible = [testimonials[previous], testimonials[activeIndex], testimonials[next]];
  const move = (step: number) => setActiveIndex((index) => (index + step + testimonials.length) % testimonials.length);

  return (
    <section className="bg-white py-14 md:py-20" aria-label="Client testimonials">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <h2 className="mb-10 text-center text-3xl font-bold text-[#00418d] md:text-4xl">What Our Clients Say</h2>
        <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial" className="absolute left-0 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-3 text-[#00418d] shadow-lg transition hover:bg-blue-50 md:block"><ChevronLeft className="h-6 w-6" /></button>
          <div className="grid min-h-[350px] grid-cols-1 items-center gap-5 md:grid-cols-[1fr_1.5fr_1fr] md:px-8">
            {visible.map((testimonial, index) => <article key={`${testimonial.id}-${activeIndex}`} className={`flex h-full flex-col items-center justify-center rounded-2xl bg-[#00418d] p-6 text-center text-white shadow-xl transition-all duration-500 ${index === 1 ? "min-h-[330px] scale-100" : "hidden min-h-[260px] opacity-75 md:flex md:scale-95"}`}>
              <Image src={testimonial.image} alt="" width={76} height={76} className="mb-3 h-16 w-16 rounded-full border-2 border-white object-cover" />
              <h3 className="font-bold">{testimonial.name}</h3>
              <p className="mb-3 text-xs text-blue-100">{testimonial.title}</p>
              <div className="mb-3 flex" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, star) => <Star key={star} className="h-4 w-4 fill-[#f6c648] text-[#f6c648]" />)}</div>
              <p className="text-sm leading-relaxed">“{testimonial.quote}”</p>
            </article>)}
          </div>
          <button type="button" onClick={() => move(1)} aria-label="Next testimonial" className="absolute right-0 top-1/2 z-20 hidden translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-3 text-[#00418d] shadow-lg transition hover:bg-blue-50 md:block"><ChevronRight className="h-6 w-6" /></button>
        </div>
        <div className="mt-7 flex justify-center gap-2">{testimonials.map((testimonial, index) => <button key={testimonial.id} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show testimonial ${index + 1}`} aria-current={activeIndex === index} className={`h-2.5 rounded-full transition-all ${activeIndex === index ? "w-8 bg-[#00418d]" : "w-2.5 bg-gray-300 hover:bg-gray-500"}`} />)}</div>
      </div>
    </section>
  );
}
