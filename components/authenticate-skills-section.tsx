import Image from "next/image";

export default function AuthenticateSkillsSection() {
  const leftImages = [
    { src: "/images/homepage/skills_1.png", alt: "Professional working in a technology environment", rotate: "-rotate-6" },
    { src: "/images/homepage/skills_2.png", alt: "Professional using digital tools", rotate: "rotate-3" },
  ];
  const rightImages = [
    { src: "/images/homepage/skills_3.png", alt: "Professional at a workstation", rotate: "rotate-6" },
    { src: "/images/homepage/skills_4.png", alt: "Business professional working with technology", rotate: "-rotate-3" },
  ];

  return (
    <section className="overflow-hidden bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-[1fr_1.1fr_1fr] md:gap-8">
        <div className="grid grid-cols-2 items-center gap-3 md:gap-4">
          {leftImages.map((image) => <div key={image.src} className={`group overflow-hidden rounded-xl shadow-xl transition duration-500 hover:rotate-0 hover:scale-105 ${image.rotate}`}><Image src={image.src} alt={image.alt} width={350} height={521} className="h-64 w-full object-cover sm:h-80 md:h-[390px]" /></div>)}
        </div>
        <div className="relative z-10 mx-auto max-w-xl text-center">
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] text-[#f73e5d]">Verified Skill Testing</span>
          <h2 className="mb-5 text-3xl font-bold leading-tight text-[#00418d] md:text-4xl">Authenticate Skills,<br />Simplify Hiring</h2>
          <p className="leading-relaxed text-gray-700">SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers provide authenticated skill assessments, giving you instant access to verified reports—eliminating the need for lengthy technical interviews.</p>
        </div>
        <div className="grid grid-cols-2 items-center gap-3 md:gap-4">
          {rightImages.map((image) => <div key={image.src} className={`group overflow-hidden rounded-xl shadow-xl transition duration-500 hover:rotate-0 hover:scale-105 ${image.rotate}`}><Image src={image.src} alt={image.alt} width={350} height={521} className="h-64 w-full object-cover sm:h-80 md:h-[390px]" /></div>)}
        </div>
      </div>
    </section>
  );
}
