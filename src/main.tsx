import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "next-themes";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { TrainerProvider } from "./app/TrainerContext";
import App from "./app/App";
import Home from "./app/pages/Home";
import NotFound from "./app/pages/NotFound";
import FeaturePage from "./app/pages/FeaturePage";
import { pages } from "./app/seoContent";
import Community from "./app/pages/Community";
import Builder from "./app/pages/Builder";
import Trainer from "./app/pages/Trainer";
import Lines from "./app/pages/Lines";
import { Toaster } from "./app/components/ui/sonner";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
  <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
    <DndProvider backend={HTML5Backend}>
      <TrainerProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<App />}>
              <Route index element={<Home />} />
              <Route path="home" element={<Home />} />
              <Route path="community" element={<Community />} />
              <Route path="features" element={<FeaturePage page={pages.features} />} />
              <Route path="features/charts" element={<FeaturePage page={pages.featureCharts} />} />
              <Route path="features/trainer" element={<FeaturePage page={pages.featureTrainer} />} />
              <Route path="features/lines" element={<FeaturePage page={pages.featureLines} />} />
              <Route path="charts" element={<Builder />} />
              <Route path="lines" element={<Lines />} />
              <Route path="trainer" element={<Trainer />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster position="bottom-center" />
      </TrainerProvider>
    </DndProvider>
  </ThemeProvider>
  </HelmetProvider>
);
