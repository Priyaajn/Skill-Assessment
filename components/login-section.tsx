"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BookOpen, BarChart3, FileText, Search, Target, Users } from "lucide-react";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-[#000c2a] py-14 md:py-20" id="account-access">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#f7fbff] p-7 sm:p-10">
            <span className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#00a8e8]">SkillKwiz platform</span>
            <h2 className="mb-3 text-3xl font-bold leading-tight text-[#00418d]">Skill Assessment Library</h2>
            <p className="mb-7 max-w-md text-gray-600">Explore verified skill assessments and make confident, data-led talent decisions.</p>
            <div className="grid grid-cols-3 gap-5">
              {[
                { Icon: Target, label: "Assess" },
                { Icon: BarChart3, label: "Analyse" },
                { Icon: BookOpen, label: "Learn" },
                { Icon: Search, label: "Discover" },
                { Icon: Users, label: "Connect" },
                { Icon: FileText, label: "Reports" },
              ].map(({ Icon, label }) => <div key={label} className="flex flex-col items-center gap-2 text-center"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#00a8e8] shadow-sm"><Icon className="h-7 w-7" /></span><span className="text-xs font-semibold text-[#31506f]">{label}</span></div>)}
            </div>
            <div className="mt-8 flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
              <Image src="/images/homepage/skills_5.png" alt="Professional developing technical skills" width={76} height={110} className="h-20 w-16 rounded-lg object-cover" />
              <div><p className="font-semibold text-[#00418d]">Authenticate skills. Simplify hiring.</p><p className="mt-1 text-sm text-gray-600">Secure testing and instant assessment insights.</p></div>
            </div>
          </div>

          <div className="flex items-center bg-[#00418d] p-7 sm:p-10">
            <div className="w-full">
              <div className="mb-7 flex gap-6 border-b border-white/25">
                <button type="button" onClick={() => { setMode("signin"); setSubmitted(false); }} className={`border-b-2 pb-3 text-lg font-semibold ${mode === "signin" ? "border-[#f6c648] text-white" : "border-transparent text-white/60"}`}>Sign In</button>
                <button type="button" onClick={() => { setMode("signup"); setSubmitted(false); }} className={`border-b-2 pb-3 text-lg font-semibold ${mode === "signup" ? "border-[#f6c648] text-white" : "border-transparent text-white/60"}`}>Sign Up</button>
              </div>
              {submitted ? (
                <div role="status" className="rounded-xl bg-white/10 p-6 text-white"><h3 className="mb-2 text-xl font-bold">{mode === "signup" ? "Thank you for signing up!" : "Thank you!"}</h3><p className="text-white/85">This is a frontend demonstration. Account details are not sent to a server.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-5 rounded-lg bg-[#f73e5d] px-5 py-2 font-semibold">Continue</button></div>
              ) : (
                <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
                  <h3 className="text-2xl font-bold text-white">{mode === "signup" ? "Create your SkillKwiz account" : "Sign in to SkillKwiz"}</h3>
                  {mode === "signup" && <input aria-label="Full name" type="text" placeholder="Full name" required className="w-full rounded-lg border-0 bg-white px-4 py-3 text-gray-900 outline-none ring-[#00a8e8] focus:ring-2" />}
                  <input aria-label="Email" type="email" placeholder="Email address" required className="w-full rounded-lg border-0 bg-white px-4 py-3 text-gray-900 outline-none ring-[#00a8e8] focus:ring-2" />
                  <input aria-label="Password" type="password" placeholder="Password" minLength={6} required className="w-full rounded-lg border-0 bg-white px-4 py-3 text-gray-900 outline-none ring-[#00a8e8] focus:ring-2" />
                  {mode === "signup" && <input aria-label="Confirm password" type="password" placeholder="Confirm password" minLength={6} required className="w-full rounded-lg border-0 bg-white px-4 py-3 text-gray-900 outline-none ring-[#00a8e8] focus:ring-2" />}
                  {mode === "signin" && <div className="flex items-center justify-between text-sm text-white"><label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4" />Remember me</label><a href="mailto:info@skillkwiz.com?subject=Password%20assistance" className="underline">Forgot password?</a></div>}
                  <button type="submit" className="w-full rounded-lg bg-[#f73e5d] px-5 py-3 font-bold text-white transition hover:bg-[#df2d4d]">{mode === "signup" ? "Create Account" : "Sign In"}</button>
                  <p className="text-center text-xs text-white/70">Demo form only · No credentials are stored or transmitted.</p>
                </form>
              )}
              <p className="mt-5 text-center text-sm text-white/80">Learn more about SkillKwiz? <Link href="/about" className="font-semibold text-[#f6c648] underline">About Us</Link></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
