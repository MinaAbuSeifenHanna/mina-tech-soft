"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/section";
import { setCookie } from "cookies-next";

export default function PlatformLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      // Set a simple cookie for middleware protection
      const token = await userCredential.user.getIdToken();
      setCookie("firebaseToken", token, { maxAge: 60 * 60 * 24 * 7, path: "/" });
      router.push("/platform");
    } catch (err: any) {
      setError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section className="min-h-[80vh] flex items-center justify-center pt-32">
      <div className="container-shell max-w-md w-full">
        <div className="glass rounded-[32px] p-8 shadow-glow border border-cyanGlow/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Student Portal</h1>
            <p className="text-sm text-slate-400">Sign in to access your courses</p>
          </div>
          
          {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-xl mb-6 text-sm">{error}</div>}
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-ink/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyanGlow transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-ink/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyanGlow transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyanGlow text-ink font-bold py-3.5 rounded-xl hover:bg-cyanGlow/90 transition-all disabled:opacity-50 mt-4"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400 border-t border-white/10 pt-6">
            Don&apos;t have an account?{" "}
            <Link href="/platform/signup" className="text-cyanGlow font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </Section>
  );
}
