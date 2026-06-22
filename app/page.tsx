import type { Metadata } from "next";
import Image from "next/image";
import { AlumniContactForm } from "@/components/AlumniContactForm";
import "./globals.css";

export const metadata: Metadata = {
  title: "AHS Class of '81 Contact Information",
  description:
    "Collecting info for future reunion and get togethers for the AHS Class of 1981.",
};

export default function Home() {
  return (
    <main className="page">
      <div className="card">
        <header className="header">
          <h1>AHS Class of &apos;81 Contact information</h1>
          <p className="subtitle">
            Collecting Info for Future Reunion/ Get Togethers
          </p>
        </header>
        <Image
          src="/ahs81header.jpg"
          alt="AHS Class of '81 viking mascot celebrating 50 years"
          width={1394}
          height={1128}
          className="header-image"
          priority
        />
        <AlumniContactForm />
      </div>
    </main>
  );
}
