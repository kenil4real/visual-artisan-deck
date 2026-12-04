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
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="kekera-home">
      <BlogHeader />

      <section className="login-section" aria-label="Client login">
        <div className="wrap">
          <div className="login-shell">
            <div className="login-pitch">
              <p className="kick">Kekera Client Portal</p>
              <h2>
                Your leads, calls, and reviews. <em>One login.</em>
              </h2>
              <p>
                Everything we run for your business, in one place, updated
                every week.
              </p>
              <ul className="login-points">
                <li>
                  <b>01</b> Leads and calls as they come in
                </li>
                <li>
                  <b>02</b> Reviews answered on time
                </li>
                <li>
                  <b>03</b> What we did this week, and what is next
                </li>
              </ul>
            </div>

            <div className="login-card">
            <p className="kick">Kekera Client Portal</p>
            <h1>
              Welcome <em>back.</em>
            </h1>
            <p className="login-lede">
              Sign in to see your leads, calls, reviews, and what we did this
              week.
            </p>

            <form
              className="login-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="login-field">
                <label htmlFor="login-email">Email</label>
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@yourbusiness.com"
                />
              </div>
              <div className="login-field">
                <label htmlFor="login-password">Password</label>
                <div className="login-pass">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    placeholder="Your password"
                  />
                  <button
                    type="button"
                    className="login-toggle"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
              <button className="btn btn-accent login-submit" type="submit">
                Sign in
              </button>
            </form>

            {sent ? (
              <p className="login-note" role="status">
                Portal access is invite-only. If you are a Kekera client,
                email{" "}
                <a href="mailto:contact@kekerainc.com?subject=Portal%20access">
                  contact@kekerainc.com
                </a>{" "}
                and we will send your sign-in link.
              </p>
            ) : null}

            <div className="login-help">
              <a href="mailto:contact@kekerainc.com?subject=Portal%20access">
                Forgot your password?
              </a>
              <span>
                Need access?{" "}
                <a href="mailto:contact@kekerainc.com">
                  contact@kekerainc.com
                </a>
              </span>
            </div>

              <p className="login-meta">
                Clients only. We reply within one business day.
              </p>
            </div>
          </div>
        </div>
      </section>

      <BlogFooter />
    </div>
  );
}
