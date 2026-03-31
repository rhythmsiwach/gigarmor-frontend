import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { AppProvider } from "./context/AppContext";
import { AuthProvider } from "./context/AuthContext";
import { PolicyProvider } from "./context/PolicyContext";

export default function App() {
  return (
    <AppProvider>
      <AuthProvider>
        <PolicyProvider>
          <RouterProvider router={router} />
        </PolicyProvider>
      </AuthProvider>
    </AppProvider>
  );
}
