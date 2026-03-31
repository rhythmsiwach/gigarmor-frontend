import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/Home/HomePage";
import RegisterPage from "./pages/Register/RegisterPage";
import PolicyPage from "./pages/Policy/PolicyPage";
import PremiumPage from "./pages/Premium/PremiumPage";
import TriggersPage from "./pages/Triggers/TriggersPage";
import ClaimsPage from "./pages/Claims/ClaimsPage";
import WorkerPage from "./pages/Worker/WorkerPage";
import AdminPage from "./pages/Admin/AdminPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "policy", element: <PolicyPage /> },
      { path: "premium", element: <PremiumPage /> },
      { path: "triggers", element: <TriggersPage /> },
      { path: "claims", element: <ClaimsPage /> },
      { path: "worker", element: <WorkerPage /> },
      { path: "admin", element: <AdminPage /> }
    ]
  }
]);
