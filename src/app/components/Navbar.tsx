import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useTheme } from "next-themes";
import { Download, Upload, Sun, Moon, Menu, ChevronDown, GitBranch, Grid3X3, Target } from "lucide-react";
import logoSvg from "../imgs/logo.svg";
import { useTrainerContext } from "../TrainerContext";
import { featureMenu } from "../seoContent";
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle } from "./ui/drawer";

const featureIcons: Record<string, typeof Grid3X3> = {
  "/features/charts/": Grid3X3,
  "/features/trainer/": Target,
  "/features/lines/": GitBranch,
};

export default function Navbar({ scrolled }: { scrolled: boolean }) {
  const { theme, setTheme } = useTheme();
  const { ranges, drills, lineDrills, importRef, exportData, importData } = useTrainerContext();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const featuresRef = useRef<HTMLDivElement>(null);
  const hoverCloseRef = useRef<number | null>(null);
  const pointerTypeRef = useRef<string>("mouse");
  const location = useLocation();
  const featuresActive = location.pathname.startsWith("/features");
  const darkOverlay = !scrolled && location.pathname.replace(/\/+$/, "") === "/community";
  const logoSrc = darkOverlay || theme === "dark" ? "/grindsafe-logo-dark.svg" : (logoSvg as string);

  const clearHoverClose = () => {
    if (hoverCloseRef.current !== null) {
      window.clearTimeout(hoverCloseRef.current);
      hoverCloseRef.current = null;
    }
  };

  const openFeatures = () => {
    clearHoverClose();
    setFeaturesOpen(true);
  };

  const closeFeaturesSoon = () => {
    clearHoverClose();
    hoverCloseRef.current = window.setTimeout(() => {
      setFeaturesOpen(false);
      hoverCloseRef.current = null;
    }, 150);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (featuresRef.current && !featuresRef.current.contains(event.target as Node)) {
        clearHoverClose();
        setFeaturesOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        clearHoverClose();
        setFeaturesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    clearHoverClose();
    setFeaturesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    return () => clearHoverClose();
  }, []);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
      darkOverlay
        ? isActive
          ? "bg-white/15 text-white"
          : "text-white/75 hover:bg-white/10 hover:text-white"
        : isActive
          ? "bg-secondary text-foreground"
          : "text-muted-foreground hover:text-foreground"
    }`;

  const featuresButtonClass = `inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
    darkOverlay
      ? featuresActive || featuresOpen
        ? "bg-white/15 text-white"
        : "text-white/75 hover:bg-white/10 hover:text-white"
      : featuresActive || featuresOpen
        ? "bg-secondary text-foreground"
        : "text-muted-foreground hover:text-foreground"
  }`;

  const pillButtonClass = `flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors ${
    darkOverlay
      ? "border-white/25 text-white/80 hover:border-white/60 hover:text-white"
      : "border-border text-muted-foreground hover:border-muted-foreground hover:text-foreground"
  }`;

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-40 px-4 md:px-8">
      <div
        className={`pointer-events-none mx-auto flex w-full max-w-5xl items-center gap-2 transition-[margin,padding,background-color,border-color,box-shadow] duration-300 ease-out md:gap-4 ${
          scrolled
            ? "mt-3 rounded-full border border-border/70 bg-background/80 px-3 py-2 shadow-lg shadow-black/5 backdrop-blur-xl"
            : "mt-0 rounded-full border border-transparent bg-transparent px-0 py-3"
        }`}
      >
        <Link
          to="/"
          aria-label="GrindSafe home"
          className="pointer-events-auto flex shrink-0 items-center gap-2.5"
        >
          <img src={logoSrc} alt="GrindSafe" className="h-[22px]" />
        </Link>

        <nav className="pointer-events-auto hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={navClass}>Home</NavLink>

          <div
            className="relative"
            ref={featuresRef}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") openFeatures();
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") closeFeaturesSoon();
            }}
            onBlur={(event) => {
              if (!featuresRef.current?.contains(event.relatedTarget as Node | null)) {
                clearHoverClose();
                setFeaturesOpen(false);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={featuresOpen}
              aria-controls="features-menu"
              onPointerDown={(event) => {
                pointerTypeRef.current = event.pointerType || "mouse";
              }}
              onClick={(event) => {
                if (event.detail === 0 || pointerTypeRef.current !== "mouse") {
                  clearHoverClose();
                  setFeaturesOpen((open) => !open);
                } else {
                  openFeatures();
                }
              }}
              className={featuresButtonClass}
            >
              Features
              <ChevronDown size={13} className={`transition-transform ${featuresOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>

            {featuresOpen && (
              <div id="features-menu" className="absolute left-0 top-full z-50 pt-2">
                <div className="w-[340px] rounded-xl border border-border bg-popover p-2 shadow-lg">
                  {featureMenu.map((page) => {
                    const Icon = featureIcons[page.routePath] ?? Grid3X3;
                    return (
                      <Link
                        key={page.routePath}
                        to={page.routePath}
                        onClick={() => setFeaturesOpen(false)}
                        className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-secondary"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon size={15} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-foreground">{page.navLabel}</span>
                          <span className="block text-[11px] leading-snug text-muted-foreground">
                            {page.cta.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/community/" className={navClass}>Community</NavLink>
        </nav>

        <div className="pointer-events-auto ml-auto flex items-center gap-2">
          <span className={`hidden md:inline whitespace-nowrap text-xs mr-1 ${darkOverlay ? "text-white/70" : "text-muted-foreground"}`}>
            {ranges.length} range{ranges.length !== 1 ? "s" : ""} · {drills.length} drill{drills.length !== 1 ? "s" : ""}{lineDrills.length > 0 ? ` · ${lineDrills.length} line drill${lineDrills.length !== 1 ? "s" : ""}` : ""}
          </span>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={pillButtonClass}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={13} /> : <Moon size={13} />}
          </button>

          <div className="hidden lg:flex items-center gap-2">
            <button onClick={exportData} className={pillButtonClass}>
              <Download size={13} /> Export
            </button>
            <button onClick={() => importRef.current?.click()} className={pillButtonClass}>
              <Upload size={13} /> Import
            </button>
          </div>

          <input ref={importRef} type="file" accept=".json" className="hidden" onChange={importData} />

          <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
            <DrawerTrigger asChild>
              <button className={`lg:hidden ${pillButtonClass}`}>
                <Menu size={15} />
              </button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>GrindSafe</DrawerTitle>
              </DrawerHeader>
              <div className="px-4 pb-6 flex flex-col gap-3">
                <nav className="flex flex-col gap-1">
                  <NavLink
                    to="/"
                    end
                    onClick={() => setDrawerOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"}`
                    }
                  >
                    Home
                  </NavLink>
                  <div className="px-4 pt-2.5 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Features
                  </div>
                  <div className="ml-4 mb-1 flex flex-col gap-0.5 border-l border-border pl-2">
                    {featureMenu.map((page) => {
                      const Icon = featureIcons[page.routePath] ?? Grid3X3;
                      return (
                        <NavLink
                          key={page.routePath}
                          to={page.routePath}
                          onClick={() => setDrawerOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? "bg-secondary text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"}`
                          }
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icon size={14} aria-hidden="true" />
                          </span>
                          {page.navLabel}
                        </NavLink>
                      );
                    })}
                  </div>
                  <NavLink
                    to="/community/"
                    onClick={() => setDrawerOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"}`
                    }
                  >
                    Community
                  </NavLink>
                </nav>
                <div className="h-px bg-border my-1" />
                <div className="flex items-center gap-3 px-1">
                  <span className="text-xs text-muted-foreground">{ranges.length} range{ranges.length !== 1 ? "s" : ""} · {drills.length} drill{drills.length !== 1 ? "s" : ""}{lineDrills.length > 0 ? ` · ${lineDrills.length} line drill${lineDrills.length !== 1 ? "s" : ""}` : ""}</span>
                </div>
                <div className="flex gap-2 px-1">
                  <button onClick={() => { exportData(); setDrawerOpen(false); }} className="flex items-center gap-1.5 text-xs px-4 py-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground transition-colors">
                    <Download size={13} /> Export
                  </button>
                  <button onClick={() => { importRef.current?.click(); setDrawerOpen(false); }} className="flex items-center gap-1.5 text-xs px-4 py-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground transition-colors">
                    <Upload size={13} /> Import
                  </button>
                </div>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
