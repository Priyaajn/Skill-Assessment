import Image from "next/image";
import Link from "next/link";

const features = [
  { title: "Skill Library", image: "/images/homepage/books.gif", description: "Access an extensive library of skill assessments covering technical, professional and soft skills for comprehensive candidate evaluation." },
  { title: "Secure Testing", image: "/images/homepage/guard.gif", description: "Assessments take place in secure, content-aware environments with candidate authentication and identity verification." },
  { title: "Flexible Pricing", image: "/images/homepage/dollar.gif", description: "Choose a credit-based model and pay for what you use, with enterprise options for larger organizations." },
];

export default function WhyChooseSection() {
  return (
    <section className="relative isolate overflow-hidden py-16 text-white md:py-20">
      <Image src="/images/homepage/why_choose_banner_2.png" alt="" fill sizes="100vw" className="-z-20 object-cover" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[#003b7b]/65" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <h2 className="mb-3 text-center text-3xl font-bold md:text-4xl">Why Choose SkillKwiz?</h2>
        <p className="mx-auto mb-12 max-w-3xl text-center text-sm leading-relaxed text-white/90 md:text-base">Discover our unique value propositions designed to enhance your recruitment strategy and help you make confident, skills-based hiring decisions.</p>
        <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-3 md:gap-8">
          {features.map((feature, index) => <article key={feature.title} className={`mx-auto flex w-full max-w-sm flex-col items-center rounded-2xl bg-white px-7 py-8 text-center text-gray-800 shadow-2xl transition duration-500 hover:-translate-y-3 ${index === 0 ? "md:rotate-[-5deg] md:translate-y-5" : index === 2 ? "md:rotate-[5deg] md:translate-y-5" : "md:scale-105"}`}>
            <div className="mb-5 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#e7f2ff] p-2"><Image src={feature.image} alt={`${feature.title} animation`} width={100} height={100} className="h-full w-full object-contain" unoptimized /></div>
            <h3 className="mb-3 text-xl font-bold text-[#00418d]">{feature.title}</h3>
            <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
          </article>)}
        </div>
        <div className="mt-16 text-center">
          <h3 className="mb-4 text-2xl font-bold">Join the Talent Revolution</h3>
          <p className="mx-auto mb-7 max-w-2xl text-sm leading-relaxed text-white/90">Take the first step towards transforming your hiring process with secure, verified skill assessments.</p>
          <Link href="/services" className="inline-flex rounded-full bg-[#f6c648] px-8 py-3 font-semibold text-[#102f56] transition hover:bg-white">Get Started</Link>
        </div>
      </div>
    </section>
  );
}
