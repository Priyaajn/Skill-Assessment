
"use client";

import Image from "next/image";
import { useState } from "react";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-64 bg-[#00418d]" : "w-24 bg-[#c3dfff]"
    }`;

  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
      downloadFile: "/downloads/assessment-guide.txt",
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
      downloadFile: "/downloads/skillkwiz-resource.txt",
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
      downloadFile: "/downloads/sample-candidate-report.pdf",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="w-full bg-white pb-12 pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <h2 className="mb-4 text-center text-3xl font-bold">
              Mastering Knowledge & Growth
            </h2>

            <p className="mx-auto mb-8 max-w-3xl text-center">
              In a world of constant change, continuous learning is the key to
              success...
            </p>

            {/* Indicators */}
            <div className="mb-10 flex justify-center gap-2">
              {blogPosts.map((_, index) => (
                <div key={index} className={indicatorClasses(index)} />
              ))}
            </div>

            {/* Featured Blog Posts */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {blogPosts.map((post, index) => (
                <div
                  key={index}
                  className="group flex cursor-pointer flex-col"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="relative mb-4 overflow-hidden">
                    <Image
                      src={post.img}
                      alt={post.title}
                      width={380}
                      height={240}
                      className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="mb-1 text-lg font-bold">{post.title}</h3>

                  {/* Blue Download Link */}
                  <a
                    href={post.downloadFile}
                    download
                    className="w-fit text-sm font-medium text-[#00418d] transition-colors hover:text-[#f73e5d] hover:underline"
                  >
                    {post.subtitle}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Blog Posts */}
          <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Blog Post 4 */}
            <div className="flex h-full flex-col">
              <div className="relative mb-4 h-60">
                <Image
                  src="/images/blogpage/4.png"
                  alt="Tech skills"
                  width={580}
                  height={240}
                  className="h-full w-full object-cover"
                />
              </div>

              <h3 className="mb-2 text-xl font-bold">
                Top 10 Tech Skills That Can Land You a High-Paying Job
              </h3>

              <p className="mb-4 text-sm text-gray-600">
                Why Tech Skills Are Essential in 2025
              </p>
            </div>

            {/* Blog Post 5 */}
            <div className="flex h-full flex-col">
              <div className="relative mb-4 h-60">
                <Image
                  src="/images/blogpage/5.png"
                  alt="Learning motivation"
                  width={580}
                  height={240}
                  className="h-full w-full object-cover"
                />
              </div>

              <h3 className="mb-2 text-xl font-bold">
                How to Stay Motivated While Learning New Skills
              </h3>

              <p className="mb-4 text-sm text-gray-600">
                Why Motivation Is Key to Skill Development
              </p>
            </div>
          </div>

          {/* Knowledge Articles */}
          <div className="mb-12">
            <h2 className="mb-6 text-3xl font-bold">
              Mastering Knowledge & Growth
            </h2>

            <p className="mb-10 max-w-4xl leading-relaxed">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower you to
              achieve more in both your personal and professional journey.
            </p>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {/* Article 1 */}
              <div className="mb-4 flex gap-4">
                <div className="h-24 w-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/6.png"
                    alt="Online learning"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-gray-600">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    The Future of Online Learning
                  </h3>
                </div>
              </div>

              {/* Article 2 */}
              <div className="mb-4 flex gap-4">
                <div className="h-24 w-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/7.png"
                    alt="Career skills"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-gray-600">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    5 Essential Skills to Boost Your Career in 2025
                  </h3>
                </div>
              </div>

              {/* Article 3 */}
              <div className="mb-4 flex gap-4">
                <div className="h-24 w-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/8.png"
                    alt="Gamification"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-gray-600">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    How Gamification Enhances Learning & Engagement
                  </h3>
                </div>
              </div>

              {/* Article 4 */}
              <div className="mb-4 flex gap-4">
                <div className="h-24 w-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/1.png"
                    alt="Career boost"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-gray-600">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    5 Essential Skills to Boost Your Career in 2025
                  </h3>
                </div>
              </div>

              {/* Article 5 */}
              <div className="mb-4 flex gap-4">
                <div className="h-24 w-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/4.png"
                    alt="Microlearning"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-gray-600">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    The Power of Microlearning
                  </h3>
                </div>
              </div>

              {/* Article 6 */}
              <div className="mb-4 flex gap-4">
                <div className="h-24 w-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/2.png"
                    alt="Learning revolution"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="mb-1 text-sm text-gray-600">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    Revolutionizing the Way We Learn
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
