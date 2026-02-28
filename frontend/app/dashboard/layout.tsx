"use client";
import { useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { Button, Spinner } from "../components/ui";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading) return <Spinner fullPage />;
  if (!user) return null;

  const navItems = [
    { href: "/dashboard", label: "📊 Dashboard", exact: true },
    { href: "/dashboard/vendors", label: "🏢 Vendors" },
    { href: "/dashboard/payouts", label: "💸 Payouts" },
  ];

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>💰 Payout MVP</h2>
          <span
            className={`role-badge ${user.role === "OPS" ? "role-ops" : "role-finance"}`}
          >
            {user.role}
          </span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href, item.exact) ? "active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            Signed in as
            <br />
            <strong style={{ color: "var(--text-secondary)" }}>
              {user.name}
            </strong>
          </div>
          <Button variant="ghost" fullWidth size="sm" onClick={logout}>
            🚪 Logout
          </Button>
        </div>
      </aside>

      <main className="main-content">{children}</main>
    </div>
  );
}
