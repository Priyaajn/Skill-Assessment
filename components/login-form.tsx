"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, UserRound } from "lucide-react";

interface LoginFormProps { onLogin: (userType: "employer" | "employee") => void; }

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (mode === "signup") {
      setNotice("Thank you for signing up! This demonstration form does not create a server-side account.");
      return;
    }
    onLogin(userType);
  };

  return (
    <div className="mx-auto w-full max-w-lg text-white">
      <h1 className="mb-2 text-center text-3xl font-semibold">{mode === "login" ? "Welcome Back" : "Create Your Account"}</h1>
      <p className="mb-7 text-center text-gray-200">{mode === "login" ? "Sign in to access your SkillKwiz account" : "Register as an employee or employer"}</p>
      <div className="mb-6 grid grid-cols-2 gap-3">
        {(["employee", "employer"] as const).map((type) => <button key={type} type="button" onClick={() => setUserType(type)} className={`rounded-lg px-4 py-3 font-medium capitalize transition ${userType === type ? "bg-[#245eae] text-white ring-2 ring-blue-200" : "bg-white/15 text-white/80 hover:bg-white/25"}`}>{type === "employee" ? "👤 Employee" : "🏢 Employer"}</button>)}
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        {mode === "signup" && <div><label htmlFor="signup-name" className="mb-2 block">Full Name</label><div className="relative"><UserRound className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" /><input id="signup-name" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Enter your full name" required className="w-full rounded-lg bg-[#333333] py-3 pl-11 pr-4 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-300" /></div></div>}
        <div><label htmlFor="login-email" className="mb-2 block">Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" /><input id="login-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email" required className="w-full rounded-lg bg-[#333333] py-3 pl-11 pr-4 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-300" /></div></div>
        <div><label htmlFor="login-password" className="mb-2 block">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" /><input id="login-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required minLength={6} className="w-full rounded-lg bg-[#333333] py-3 pl-11 pr-12 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-300" /><button type="button" onClick={() => setShowPassword((show) => !show)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300">{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button></div></div>
        {mode === "login" && <div className="text-right"><a href="mailto:info@skillkwiz.com?subject=Password%20assistance" className="text-sm text-blue-300 underline">Forgot Password?</a></div>}
        <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] py-3 font-semibold text-white transition hover:opacity-90">{mode === "login" ? "Login" : "Create Account"}</button>
      </form>
      {notice && <p role="status" className="mt-4 rounded-lg bg-green-500/15 p-3 text-sm text-green-100">{notice}</p>}
      <p className="mt-6 text-center text-sm text-gray-200">{mode === "login" ? "Don't have an account?" : "Already have an account?"} <button type="button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setNotice(""); }} className="font-semibold text-blue-300 underline">{mode === "login" ? "Sign Up" : "Sign In"}</button></p>
      <p className="mt-3 text-center text-xs text-gray-300">Demo interface · Authentication is not connected to a backend.</p>
    </div>
  );
}
