import type { Metadata } from "next";
import { AboutClient } from "./about-client";

export const metadata: Metadata = {
  title: "About Mina AbuSeifen Hanna",
  description: "Professional profile for Mina AbuSeifen Hanna, founder of Mina Tech Soft and Tech Spot for Training & Courses."
};

export default function AboutPage() {
  return <AboutClient />;
}
