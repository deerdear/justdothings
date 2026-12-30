import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense } from "react";
import { navItems } from "./nav-items";

const App = () => (
  <BrowserRouter>
    <Suspense fallback={null}>
      <Routes>
        {navItems.map(({ to, page }) => (
          <Route key={to} path={to} element={page} />
        ))}
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
