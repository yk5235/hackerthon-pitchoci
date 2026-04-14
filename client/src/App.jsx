import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";

const GeneratorPage = lazy(() =>
  import("./pages/GeneratorPage").then((module) => ({
    default: module.GeneratorPage,
  })),
);
const LibraryPage = lazy(() =>
  import("./pages/LibraryPage").then((module) => ({
    default: module.LibraryPage,
  })),
);
const DashboardPage = lazy(() =>
  import("./pages/DashboardPage").then((module) => ({
    default: module.DashboardPage,
  })),
);

export default function App() {
  return (
    <Layout>
      <Suspense
        fallback={
          <div className="rounded-[1.75rem] border border-white/80 bg-white/90 p-8 text-sm text-slate-500 shadow-panel">
            Loading view...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<GeneratorPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
