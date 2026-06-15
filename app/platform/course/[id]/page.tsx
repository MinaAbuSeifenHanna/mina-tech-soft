"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getCourseById, getCourseSessions, getCourseVideos, getCourseTasks } from "@/services/courses";
import type { Course, Session, Video, Task } from "@/services/courses";
import { notFound, useRouter } from "next/navigation";
import { BookOpen, Video as VideoIcon, FileText, Download, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/section";
import { submitTask } from "@/services/storage";

export default function CourseStudentPage({ params }: { params: { id: string } }) {
  const { appUser, loading: authLoading } = useAuth();
  const router = useRouter();

  const [course, setCourse] = useState<Course | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // Task Submission State
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [textAnswer, setTextAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (authLoading) return;
      if (!appUser || !appUser.enrolledCourses.includes(params.id)) {
        router.push("/platform");
        return;
      }

      try {
        const c = await getCourseById(params.id);
        if (!c) {
          notFound();
          return;
        }
        setCourse(c);

        const [sData, vData, tData] = await Promise.all([
          getCourseSessions(params.id),
          getCourseVideos(params.id),
          getCourseTasks(params.id),
        ]);
        
        setSessions(sData);
        setVideos(vData);
        setTasks(tData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [params.id, appUser, authLoading, router]);

  const handleTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTask || !appUser) return;
    
    setIsSubmitting(true);
    try {
      await submitTask({
        userId: appUser.uid,
        taskId: activeTask.id,
        textAnswer: textAnswer,
        // fileUrl would go here if we implemented file input + storage upload in the UI
      });
      setSubmissionSuccess(true);
      setTextAnswer("");
      setTimeout(() => {
        setActiveTask(null);
        setSubmissionSuccess(false);
      }, 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || loading) {
    return <div className="text-slate-400 p-8">Loading course data...</div>;
  }

  if (!course) return null;

  return (
    <div className="pb-20">
      <div className="mb-8">
        <Link href="/platform" className="text-sm text-cyanGlow hover:underline mb-4 inline-block">
          &larr; Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-white mb-2">{course.title}</h1>
        <p className="text-slate-400 max-w-3xl">{course.description}</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_350px]">
        {/* Left Column: Sessions & Videos */}
        <div className="space-y-10">
          
          {/* Sessions List */}
          <section>
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-cyanGlow" /> Curriculum Sessions
            </h2>
            {sessions.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center text-slate-400">No sessions available yet.</div>
            ) : (
              <div className="grid gap-4">
                {sessions.map((session, index) => (
                  <div key={session.id} className="glass rounded-2xl p-6 hover:border-cyanGlow/30 transition-colors">
                    <div className="flex gap-4">
                      <div className="h-10 w-10 shrink-0 bg-cyanGlow/10 text-cyanGlow rounded-xl flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-1">{session.title}</h3>
                        <p className="text-sm text-slate-400 mb-4">{session.description}</p>
                        
                        {(session.pdfUrl || (session.attachments && session.attachments.length > 0)) && (
                          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/10">
                            {session.pdfUrl && (
                              <a href={session.pdfUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg transition-colors">
                                <Download className="h-3.5 w-3.5" /> Session PDF
                              </a>
                            )}
                            {session.attachments?.map((att, i) => (
                              <a key={i} href={att.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/5 text-slate-300 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors">
                                <Download className="h-3.5 w-3.5" /> {att.name}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Videos List */}
          <section>
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <VideoIcon className="h-5 w-5 text-cyanGlow" /> Video Library
            </h2>
            {videos.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center text-slate-400">No videos available yet.</div>
            ) : (
              <div className="grid gap-6">
                {videos.map((video) => (
                  <div key={video.id} className="glass rounded-2xl overflow-hidden">
                    {/* Assuming YouTube embed URL for demo, or HTML5 video if direct storage URL */}
                    <div className="aspect-video bg-ink/80 relative">
                      {video.url.includes("youtube.com") || video.url.includes("vimeo.com") ? (
                        <iframe src={video.url} className="absolute inset-0 w-full h-full border-0" allowFullScreen />
                      ) : (
                        <video src={video.url} controls className="absolute inset-0 w-full h-full object-contain" />
                      )}
                    </div>
                    <div className="p-4 bg-white/5">
                      <h3 className="font-semibold text-white">{video.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Tasks & Assignments */}
        <div className="space-y-6">
          <section className="glass rounded-3xl p-6 sticky top-24">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-cyanGlow" /> Course Tasks
            </h2>
            
            {tasks.length === 0 ? (
              <p className="text-sm text-slate-400">No tasks assigned for this course.</p>
            ) : (
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div key={task.id} className="p-4 rounded-xl border border-white/10 bg-white/5">
                    <h3 className="font-semibold text-white text-sm mb-1">{task.title}</h3>
                    <p className="text-xs text-slate-400 mb-3">{task.description}</p>
                    {task.deadline && (
                      <div className="text-[10px] uppercase tracking-wider text-amber-400 font-semibold mb-3">
                        Due: {new Date(task.deadline).toLocaleDateString()}
                      </div>
                    )}
                    <button
                      onClick={() => setActiveTask(task)}
                      className="w-full bg-cyanGlow/10 text-cyanGlow text-xs font-bold py-2 rounded-lg hover:bg-cyanGlow hover:text-ink transition-colors"
                    >
                      Submit Assignment
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Submission Form Modal/Inline */}
            {activeTask && (
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white text-sm">Submit: {activeTask.title}</h3>
                  <button onClick={() => setActiveTask(null)} className="text-xs text-slate-400 hover:text-white">Cancel</button>
                </div>
                
                {submissionSuccess ? (
                  <div className="bg-emerald-500/10 text-emerald-400 p-4 rounded-xl flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 className="h-4 w-4" /> Submission received!
                  </div>
                ) : (
                  <form onSubmit={handleTaskSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">Text Answer</label>
                      <textarea
                        value={textAnswer}
                        onChange={(e) => setTextAnswer(e.target.value)}
                        required
                        rows={4}
                        placeholder="Write your answer here..."
                        className="w-full bg-ink border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-cyanGlow resize-none"
                      />
                    </div>
                    {/* Note: File upload input can be added here, tied to `uploadSubmissionFile` from storage.ts */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-cyanGlow text-ink font-bold py-2.5 rounded-xl text-sm hover:bg-cyanGlow/90 transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Task"}
                    </button>
                  </form>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
