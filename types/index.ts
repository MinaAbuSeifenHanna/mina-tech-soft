// ─── User ────────────────────────────────────────────────────────────────────
export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: "student" | "admin";
  enrolledCourses: string[];
  createdAt: string;
}

// ─── Course ──────────────────────────────────────────────────────────────────
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  instructor: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  language: string;
  totalSessions: number;
  totalVideos: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Session ─────────────────────────────────────────────────────────────────
export interface Session {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  pdfUrl: string | null;
  attachments: Attachment[];
  createdAt: string;
}

export interface Attachment {
  name: string;
  url: string;
  type: string;
  size: number;
}

// ─── Video ───────────────────────────────────────────────────────────────────
export interface Video {
  id: string;
  sessionId: string;
  courseId: string;
  title: string;
  description: string;
  embedUrl: string;         // YouTube / Vimeo embed URL
  duration: string;         // e.g. "12:34"
  order: number;
  createdAt: string;
}

// ─── Task ────────────────────────────────────────────────────────────────────
export interface Task {
  id: string;
  sessionId: string;
  courseId: string;
  title: string;
  description: string;
  type: "text" | "file" | "both";
  dueDate: string | null;
  createdAt: string;
}

// ─── Submission ──────────────────────────────────────────────────────────────
export interface Submission {
  id: string;
  taskId: string;
  courseId: string;
  sessionId: string;
  studentId: string;
  studentName: string | null;
  studentEmail: string | null;
  textAnswer: string | null;
  fileUrl: string | null;
  fileName: string | null;
  status: "pending" | "reviewed" | "passed" | "failed";
  grade: number | null;
  feedback: string | null;
  submittedAt: string;
  reviewedAt: string | null;
}

// ─── Enrollment ──────────────────────────────────────────────────────────────
export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrolledAt: string;
  progress: number; // 0–100
  completedSessions: string[];
}
