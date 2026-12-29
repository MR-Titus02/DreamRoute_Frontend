// ✅ Updated OAuthRedirect.jsx with full user data
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import SkipToMain from "@/components/SkipToMain";

function OAuthRedirect() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");
    const name = params.get("name");
    const email = params.get("email");
    const role = params.get("role") || "student";
    const id = params.get("id") || params.get("userId");

    if (token && name && email && id) {
      const user = { id, name, email, role };
      login(user, token);

      if (role === "admin") {
        navigate("/admin");
      } else if (role === "institution") {
        navigate("/institution");
      } else {
        navigate("/dashboard");
      }
    } else {
      navigate("/login");
    }
  }, [location.search, login, navigate]);

  return (
    <>
      <SkipToMain />
      <main id="main-content" tabIndex="-1" className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-center text-foreground">
        <p role="status">Signing in via Google…</p>
      </main>
    </>
  );
}

export default OAuthRedirect;