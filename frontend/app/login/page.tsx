"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { Button, Input, Alert } from "../components/ui";
import api from "../lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { email, password });
      if (res.data.success) {
        login(res.data.data.token, res.data.data.user);
        router.push("/dashboard");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1>💰 Payout Manager</h1>
        <p className="subtitle">Sign in to your account</p>

        <Alert type="error" message={error} />

        <form onSubmit={handleSubmit}>
          <Input
            id="email"
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" variant="primary" fullWidth loading={loading}>
            Sign In
          </Button>
        </form>

        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            background: "rgba(99,102,241,0.08)",
            borderRadius: "8px",
            fontSize: "0.82rem",
            color: "var(--text-muted)",
          }}
        >
          <p
            style={{
              fontWeight: 600,
              marginBottom: "0.4rem",
              color: "var(--text-secondary)",
            }}
          >
            Demo Credentials
          </p>
          <p>OPS: ops@demo.com / ops123</p>
          <p>Finance: finance@demo.com / fin123</p>
        </div>
      </div>
    </div>
  );
}
