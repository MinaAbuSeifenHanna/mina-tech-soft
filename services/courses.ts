import { collection, doc, getDoc, getDocs, setDoc, query, orderBy, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  createdAt: string;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  pdfUrl: string | null;
  attachments: { name: string; url: string }[];
  order: number;
}

export interface Video {
  id: string;
  title: string;
  url: string;
  order: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string | null;
  order: number;
}

// Ensure user only gets their enrolled courses
export async function getEnrolledCourses(enrolledIds: string[]): Promise<Course[]> {
  if (!enrolledIds || enrolledIds.length === 0) return [];
  
  // Note: 'in' queries are limited to 10 items in Firestore. 
  // For larger scale, fetch all courses locally or use multiple queries.
  // We'll chunk them just in case.
  const chunks = [];
  for (let i = 0; i < enrolledIds.length; i += 10) {
    chunks.push(enrolledIds.slice(i, i + 10));
  }

  const courses: Course[] = [];
  for (const chunk of chunks) {
    const q = query(collection(db, "courses"), where("__name__", "in", chunk));
    const snap = await getDocs(q);
    snap.docs.forEach(d => courses.push({ id: d.id, ...d.data() } as Course));
  }

  return courses;
}

export async function getCourseById(courseId: string): Promise<Course | null> {
  const snap = await getDoc(doc(db, "courses", courseId));
  if (snap.exists()) {
    return { id: snap.id, ...snap.data() } as Course;
  }
  return null;
}

export async function getCourseSessions(courseId: string): Promise<Session[]> {
  const q = query(collection(db, `courses/${courseId}/sessions`), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Session));
}

export async function getCourseVideos(courseId: string): Promise<Video[]> {
  const q = query(collection(db, `courses/${courseId}/videos`), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Video));
}

export async function getCourseTasks(courseId: string): Promise<Task[]> {
  const q = query(collection(db, `courses/${courseId}/tasks`), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Task));
}
