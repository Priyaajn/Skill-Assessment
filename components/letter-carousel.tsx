
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Slide = {
  image: string;
  title: string;
  imageAlt: string;
  imagePosition: string;
  titlePosition: "left" | "center";
};

const slides: Slide[] = [
  {
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    title: "Quiz Excellence",
    imageAlt: "Hand pointing towards selected candidates",
    imagePosition: "center center",
    titlePosition: "left",
  },
  {
    image: "/images/homepage/Carousel/Secure Center.jpg",
    title: "Learning Journey",
    imageAlt: "People learning using computers",
    imagePosition: "center center",
    titlePosition: "left",
  },
  {
    image: "/images/homepage/Carousel/Skill Library.jpg",
    title: "Hiring Simplified",
    imageAlt: "Tested seal and books representing education",
    imagePosition: "center center",
    titlePosition: "center",
  },
  {
    image: "/images/homepage/Carousel/Drivers License.jpg",
    title: "Skill Assessment",
    imageAlt: "Driving licence used for candidate verification",
    imagePosition: "center center",
    titlePosition: "left",
  },
];

export default function LetterCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const move = (direction: number) => {
    setActive(
      (current) => (current + direction + slides.length) % slides.length
    );
  };

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-label="SkillKwiz homepage banners"
      className="relative w-full bg-white pt-[100px]"
    >
      <div
        className="relative h-[460px] w-full overflow-hidden bg-white sm:h-[520px] lg:h-[570px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget as Node | null
            )
          ) {
            setPaused(false);
          }
        }}
      >
        {slides.map((slide, index) => {
          const isActive = index === active;

          return (
            <article
              key={slide.title}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            >
              {/* Full background image */}
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                sizes="100vw"
                style={{
                  objectFit: "cover",
                  objectPosition: slide.imagePosition,
                }}
              />

              {/* Banner title */}
              <h2
                className={`
                  absolute top-[8%] z-10
                  max-w-[90%]
                  bg-gradient-to-r from-[#3268d7] via-[#89998b] to-[#e2bd35]
                  bg-clip-text pb-2
                  text-[27px] font-bold leading-[1.4]
                  text-transparent
                  sm:text-[30px] lg:text-[32px]
                  ${
                    slide.titlePosition === "center"
                      ? "left-1/2 -translate-x-1/2 text-center"
                      : "left-4 text-left sm:left-5 lg:left-6"
                  }
                `}
              >
                {slide.title}
              </h2>
            </article>
          );
        })}

        {/* Previous slide */}
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous banner"
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-[#17477f] shadow-md transition hover:bg-[#f6c648]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Next slide */}
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next banner"
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-[#17477f] shadow-md transition hover:bg-[#f6c648]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Slide indicators */}
        <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${slide.title}`}
              aria-current={active === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                active === index
                  ? "w-7 bg-[#f43f5e]"
                  : "w-2.5 bg-[#315f9b]/60 hover:bg-[#315f9b]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
