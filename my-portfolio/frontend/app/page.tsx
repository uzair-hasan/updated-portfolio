import { Suspense, lazy } from "react";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { navItems } from "@/data";
import Spinner from "@/components/ui/Spinner";

const Hero = lazy(() => import("@/components/Hero"));
const TechnicalSkills = lazy(() => import("@/components/TechnicalSkills"));
const Grid = lazy(() => import("@/components/Grid"));
const RecentProjects = lazy(() => import("@/components/RecentProjects"));
const Experience = lazy(() => import("@/components/Experience"));
const Approach = lazy(() => import("@/components/Approach"));
const Footer = lazy(() => import("@/components/Footer"));

export default function Home() {
  return (
    <>
      <main className="relative bg-black-100 justify-center items-center flex flex-col mx-auto sm:px-10 px-5 overflow-clip">
        <div className="max-w-7xl w-full">
          <FloatingNav navItems={navItems} />
          <Suspense fallback={<Spinner/>}>
            <Hero />
          </Suspense>
          <Suspense fallback={<Spinner/>}>
            <TechnicalSkills />
          </Suspense>
          <Suspense fallback={<Spinner/>}>
            <Grid />
          </Suspense>
          <Suspense fallback={<Spinner/>}>
            <RecentProjects />
          </Suspense>
          <Suspense fallback={<Spinner/>}>
            <Experience />
          </Suspense>
          <Suspense fallback={<Spinner/>}>
            <Approach />
          </Suspense>
          <Suspense fallback={<Spinner/>}>
            <Footer />
          </Suspense>
        </div>
      </main>
    </>
  );
}
