"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { Button, Input } from "../components/ui";
import { toast } from "react-toastify";
import api from "../lib/api";
import { getErrorMessage } from "../lib/utils";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { email, password });
      if (res.data.success) {
        toast.success("Login successful");
        login(res.data.data.token, res.data.data.user);
        router.push("/dashboard");
      }
    } catch (err: any) {
      toast.error(getErrorMessage(err, "Login failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1>💰 Payout Manager</h1>
        <p className="subtitle">Sign in to your account</p>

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

        <div className="mt-6 p-4 bg-indigo-50 rounded-lg text-sm text-slate-500">
          <p className="font-semibold mb-1 text-slate-600">
            Demo Credentials
          </p>
          <p>OPS: ops@demo.com / ops123</p>
          <p>Finance: finance@demo.com / fin123</p>
        </div>
      </div>
    </div>
  );
}
