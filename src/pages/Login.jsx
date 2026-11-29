import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CircleAlert, LoaderCircle, Lock, Mail } from "lucide-react";

import API from "../services/api";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import { saveSession } from "../utils/auth";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", formData);
      saveSession(response.data);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to see your latest job matches."
      footer={
        <>
          New to CareerFit?{" "}
          <Link to="/signup" className="font-semibold text-brand-600 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <FormField
          label="Email address"
          icon={Mail}
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />

        <FormField
          label="Password"
          icon={Lock}
          type="password"
          name="password"
          placeholder="Your password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="current-password"
          required
        />

        {error && (
          <p
            role="alert"
            className="flex items-center gap-2 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-600"
          >
            <CircleAlert size={16} />
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading && <LoaderCircle size={16} className="animate-spin" />}
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </AuthLayout>
  );
}
