"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getEnrolledCourses } from "@/services/courses";
import type { Course } from "@/services/courses";
import { BookOpen, PlayCircle } from "lucide-react";
import { SectionHeader } from "@/components/section";

export default function PlatformDashboard() {
  const { appUser, loading: authLoading } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!appUser) {
        setLoading(false);
        return;
      }
      
      try {
        const data = await getEnrolledCourses(appUser.enrolledCourses);
        setCourses(data);
      } catch (err) {
        console.error("Failed to load enrolled courses", err);
      } finally {
        setLoading(false);
      }
    }
    
    if (!authLoading) {
      load();
    }
  }, [appUser, authLoading]);

  if (authLoading || loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass rounded-2xl h-64 animate-pulse bg-white/5" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">My Learning</h1>
        <p className="text-slate-400">Welcome back, {appUser?.displayName || "Student"}. Continue your progress below.</p>
      </div>

      {courses.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center text-slate-400 border border-white/5">
          <BookOpen className="mx-auto h-12 w-12 opacity-30 mb-4" />
          <SectionHeader title="No courses enrolled" />
          <p className="mt-4">You are not enrolled in any courses yet. Please contact your instructor to be added to a track.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div key={course.id} className="glass rounded-2xl flex flex-col overflow-hidden transition-all duration-300 hover:shadow-glow hover:-translate-y-1 hover:border-cyanGlow/40">
              <div className="h-40 bg-ink/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyanGlow/20 to-blue-500/20" />
                {course.thumbnail && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover mix-blend-overlay" />
                )}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-white mb-2">{course.title}</h3>
                <p className="text-sm text-slate-400 mb-6 line-clamp-2">{course.description}</p>
                
                <Link
                  href={`/platform/course?id=${course.id}`}
                  className="mt-auto flex justify-center items-center gap-2 w-full bg-cyanGlow/10 text-cyanGlow font-semibold py-3 rounded-xl hover:bg-cyanGlow hover:text-ink transition-colors"
                >
                  <PlayCircle className="h-4 w-4" /> Continue Learning
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
