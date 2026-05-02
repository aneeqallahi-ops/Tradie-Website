import React, { Suspense, lazy } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const ParticleField = lazy(() => import("@/components/effects/ParticleField").then(m => ({ default: m.ParticleField })));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col relative">
      <Suspense fallback={null}>
        <ParticleField />
      </Suspense>
      <Navbar />
      <main className="flex-1 relative z-10">{children}</main>
      <Footer />
    </div>
  );
}
