import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "../components/Navbar";
import { getLatestApkUrl } from "../lib/github";

export const metadata: Metadata = {
  title: "Page not found | PocketScore",
  description: "The page you requested could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function NotFound() {
  const apkUrl = await getLatestApkUrl();

  return (
    <main>
      <Navbar apkUrl={apkUrl} />
      <div className="m3-container" style={{ padding: "96px 24px", textAlign: "center" }}>
        <p className="m3-label-medium" style={{ marginBottom: 12 }}>404</p>
        <h1 className="m3-headline-medium" style={{ marginBottom: 16 }}>Page not found</h1>
        <p className="m3-body-large" style={{ marginBottom: 24 }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link className="m3-button m3-button-primary" href="/">
          Go to homepage
        </Link>
      </div>
    </main>
  );
}
