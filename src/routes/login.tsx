import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { BlogHeader, BlogFooter } from "@/components/blog-chrome";

import "../homepage.css";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Client Login — Kekera Inc." },
      {
        name: "description",
        content:
          "Kekera client login. Sign in to see your leads, calls, reviews, and what we did this week.",
      },
      { property: "og:title", content: "Client Login — Kekera Inc." },
      {
        property: "og:description",
        content:
          "Sign in to the Kekera client portal: leads, calls, reviews, and what we did this week.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/login" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "/login" }],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="kekera-home">
      <BlogHeader />

      <section className="section" aria-label="Client login">
        <div className="wrap" style={{ maxWidth: 520, background: "#fffdf7", border: "1px solid #ddd3bd", borderRadius: 12, padding: "32px 28px", marginTop: 24, marginBottom: 24 }}>
          <p className="kick">Kekera Client Portal</p>
          <h1>Welcome back.</h1>
          <p className="sec-lede">
            Sign in to see your leads, calls, reviews, and what we did this week.
          </p>

          {sent ? (
            <p role="status">
              Portal access is invite-only. If you are a Kekera client, email{" "}
              <a href="mailto:contact@kekerainc.com?subject=Portal%20access">
                contact@kekerainc.com
              </a>{" "}
              and we will send your sign-in link.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <p>
                <label htmlFor="login-email">Email</label>
                <br />
                <input
                  id="login-email"
                  type="email"
                  required
                  placeholder="you@yourbusiness.com"
                  style={{ width: "100%", padding: 12, border: "1px solid #cbbfa3", borderRadius: 8, boxSizing: "border-box" }}
                />
              </p>
              <p>
                <label htmlFor="login-password">Password</label>
                <br />
                <input
                  id="login-password"
                  type="password"
                  required
                  placeholder="Your password"
                  style={{ width: "100%", padding: 12, border: "1px solid #cbbfa3", borderRadius: 8, boxSizing: "border-box" }}
                />
              </p>
              <p>
                <button className="btn btn-accent btn-block" type="submit" style={{ width: "100%", justifyContent: "center" }}>
                  Sign in
                </button>
              </p>
            </form>
          )}

          <p>
            <a href="mailto:contact@kekerainc.com?subject=Portal%20access">
              Forgot your password?
            </a>
          </p>
          <p>
            Clients only. Need access? Email{" "}
            <a href="mailto:contact@kekerainc.com">contact@kekerainc.com</a>.
          </p>
        </div>
      </section>

      <BlogFooter />
    </div>
  );
}
