import { useEffect, useRef, useState, type CSSProperties, type UIEvent } from "react";
import { Outlet, useLocation } from "react-router";
import Navbar from "./components/Navbar";

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setScrolled(false);
    const scrollRoot = mainRef.current?.firstElementChild as HTMLElement | null;
    if (scrollRoot) scrollRoot.scrollTop = 0;
  }, [location.pathname]);

  function handleScrollCapture(event: UIEvent<HTMLElement>) {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    if (target === mainRef.current || target.parentElement === mainRef.current) {
      setScrolled(target.scrollTop > 8);
    }
  }

  return (
    <div
      className="relative w-full h-dvh overflow-hidden bg-background text-foreground"
      style={{ fontFamily: "'Inter', sans-serif", "--nav-h": "4.5rem" } as CSSProperties}
    >
      <Navbar scrolled={scrolled} />
      <main ref={mainRef} className="h-full overflow-hidden" onScrollCapture={handleScrollCapture}>
        <Outlet />
      </main>
    </div>
  );
}
