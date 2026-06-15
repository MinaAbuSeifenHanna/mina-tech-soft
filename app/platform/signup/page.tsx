"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/section";
import { setCookie } from "cookies-next";

export default function PlatformSignup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCred.user, { displayName: name });
      
      await setDoc(doc(db, "users", userCred.user.uid), {
        uid: userCred.user.uid,
        name: name,
        email: userCred.user.email,
        enrolledCourses: [], // Initially enrolled in none
        createdAt: new Date().toISOString(),
      });

      const token = await userCred.user.getIdToken();
      setCookie("firebaseToken", token, { maxAge: 60 * 60 * 24 * 7, path: "/" });
      
      router.push("/platform");
    } catch (err: any) {
      setError(err.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section className="min-h-[80vh] flex items-center justify-center pt-32">
      <div className="container-shell max-w-md w-full">
        <div className="glass rounded-[32px] p-8 shadow-glow border border-cyanGlow/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-sm text-slate-400">Join the learning platform</p>
          </div>
          
          {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-xl mb-6 text-sm">{error}</div>}
          
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-ink/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyanGlow transition-colors"
                required
              />
            </div>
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
                minLength={6}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyanGlow text-ink font-bold py-3.5 rounded-xl hover:bg-cyanGlow/90 transition-all disabled:opacity-50 mt-4"
            >
              {loading ? "Creating..." : "Sign Up"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400 border-t border-white/10 pt-6">
            Already have an account?{" "}
            <Link href="/platform/login" className="text-cyanGlow font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </Section>
  );
}
