
"use client";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#00418d] pt-28 text-white">
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/homepage/1.png"
        >
          <source
            src="/images/homepage/banner_video.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 md:py-14">
          <h1 className="mb-4 text-center text-4xl font-bold md:text-5xl">
            ELEVATE YOUR BUSINESS
          </h1>

          <p className="mx-auto mb-6 max-w-3xl text-center text-sm leading-relaxed">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>

          <div className="flex justify-center">
            <Link
              href="/services"
              className="rounded-full bg-[#f73e5d] px-8 py-3 font-semibold text-white transition hover:bg-[#df2d4d]"
            >
              Sign Up
            </Link>
          </div>
        </div>

        <div className="pointer-events-none absolute right-0 top-0 z-0 h-full w-1/2 opacity-20">
          <Image
            src="/images/homepage/home_globe.gif"
            alt="SkillKwiz assessment platform"
            width={600}
            height={400}
            unoptimized
            className="h-auto w-full"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-6">
        <div className="mx-auto grid max-w-7xl auto-rows-min gap-5 px-6 md:grid-cols-3">
          <div className="group flex min-h-[260px] flex-col items-center rounded-lg bg-white p-5 text-center shadow-lg transition-all duration-500 hover:bg-[#00418d]">
            <Image
              src="/images/aboutpage/eye.gif"
              alt="Our vision"
              width={200}
              height={200}
              unoptimized
              className="mb-3 h-auto max-h-28 w-auto object-contain"
            />

            <h3 className="font-bold text-[#272727] transition-colors duration-300 group-hover:text-white">
              OUR VISION
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#272727] transition-colors duration-500 group-hover:text-white">
              We envision a future where skill assessments empower companies
              to grow confidently by hiring and developing talent based on data.
            </p>
          </div>

          <div className="group flex min-h-[260px] flex-col items-center rounded-lg bg-white p-5 text-center shadow-lg transition-all duration-500 hover:bg-[#00418d]">
            <Image
              src="/images/aboutpage/mission.gif"
              alt="Our mission"
              width={200}
              height={200}
              unoptimized
              className="mb-3 h-auto max-h-28 w-auto object-contain"
            />

            <h3 className="font-bold text-[#272727] transition-colors duration-300 group-hover:text-white">
              OUR MISSION
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#272727] transition-colors duration-500 group-hover:text-white">
              We empower organizations with data-driven skill assessments
              that remove bias and streamline technical hiring.
            </p>
          </div>

          <div className="group flex min-h-[260px] flex-col items-center rounded-lg bg-white p-5 text-center shadow-lg transition-all duration-500 hover:bg-[#00418d]">
            <Image
              src="/images/aboutpage/purpose.gif"
              alt="Our purpose"
              width={200}
              height={200}
              unoptimized
              className="mb-3 h-auto max-h-28 w-auto object-contain"
            />

            <h3 className="font-bold text-[#272727] transition-colors duration-300 group-hover:text-white">
              OUR PURPOSE
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#272727] transition-colors duration-500 group-hover:text-white">
              SkillKwiz has a single purpose: to create stakeholder value
              by delivering verified skill testing solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="w-full bg-white py-6 md:py-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[0.9fr_1.1fr] md:gap-8">
            {/* Text */}
            <div className="w-full">
              <h2 className="mb-4 text-3xl font-bold text-[#00418d] md:text-4xl">
                Who We Are?
              </h2>

              <p className="mb-4 leading-relaxed text-[#272727]">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>

              <p className="mb-3 text-sm leading-relaxed text-[#272727]">
                "SkillKwiz has a single purpose and that is to create
                stakeholder value..."
              </p>

              <p className="text-sm leading-relaxed text-[#272727]">
                -Venugopal B A
                <br />
                CEO, SkillKwiz
              </p>
            </div>

            {/* Three Images */}
            <div className="grid w-full grid-cols-3 items-center gap-3 sm:gap-4">
              <div className="flex h-[260px] items-center justify-center overflow-hidden rounded-xl shadow-md sm:h-[300px]">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="Team collaboration"
                  width={220}
                  height={360}
                  className="h-full w-full object-contain animate-float-delay-2"
                />
              </div>

              <div className="flex h-[260px] items-center justify-center overflow-hidden rounded-xl shadow-md sm:h-[300px]">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="People working together"
                  width={220}
                  height={360}
                  className="h-full w-full object-contain animate-float-delay-1"
                />
              </div>

              <div className="flex h-[260px] items-center justify-center overflow-hidden rounded-xl shadow-md sm:h-[300px]">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="Team working together"
                  width={220}
                  height={360}
                  className="h-full w-full object-contain animate-float-delay-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="w-full md:w-1/3">
              <div className="relative">
                <div className="bg-[#f73e5d] p-3">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A, CEO of SkillKwiz"
                    width={300}
                    height={300}
                    className="h-auto w-full"
                  />
                </div>

                <div className="bg-[#f73e5d] py-3 text-center text-xl font-bold text-white">
                  CEO
                </div>
              </div>
            </div>

            <div className="w-full md:w-2/3">
              <p className="mb-4 leading-relaxed text-[#272727]">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>

              <p className="leading-relaxed text-[#272727]">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="w-full bg-white py-8">
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative w-full overflow-hidden rounded-xl bg-black shadow-lg">
            <video
              className="block aspect-video w-full bg-black object-contain"
              controls
              playsInline
              preload="metadata"
              poster="/images/aboutpage/about_video.png"
            >
              <source
                src="/images/aboutpage/about_video.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>
    </>
  );
}
