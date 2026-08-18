/**
 * @fileoverview App component — wires up SiteProvider, BrowserRouter / multi-page router, and RootLayout.
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SiteProvider } from "./context/SiteContext";
import RootLayout from "./layouts/RootLayout";
import HomePage from "./pages/Home";

/**
 * App component.
 */
export default function App() {
  return (
    <SiteProvider>
      <BrowserRouter>
        <RootLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* Future pages can easily be added here:
                <Route path="/about" element={<AboutPage />} />
                <Route path="/courses" element={<CoursesPage />} />
            */}
          </Routes>
        </RootLayout>
      </BrowserRouter>
    </SiteProvider>
  );
}
