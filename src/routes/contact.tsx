import { createFileRoute } from "@tanstack/react-router";

import { BlogHeader, BlogFooter } from "@/components/blog-chrome";

import "../homepage.css";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kekera Inc." },
      {
        name: "description",
        content:
          "Contact Kekera Inc. Call (445) 322-3008, email contact@kekerainc.com, or request a free Kekera Growth Review. We reply within one business day.",
      },
      { property: "og:title", content: "Contact — Kekera Inc." },
      {
        property: "og:description",
        content:
          "Call (445) 322-3008, email contact@kekerainc.com, or request a free Kekera Growth Review. We reply within one business day.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { property: "og:image", content: "https://www.kekerainc.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.kekerainc.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="kekera-home">
      <BlogHeader />

      <header className="blog-hero">
        <div className="wrap">
          <p className="kick">Contact</p>
          <h1>
            Talk to <em>Kekera.</em>
          </h1>
          <p className="sec-lede">
            Email us at{" "}
            <a href="mailto:contact@kekerainc.com">contact@kekerainc.com</a> or call{" "}
            <a href="tel:+14453223008">(445) 322-3008</a>. We reply within one business day.
          </p>
        </div>
      </header>

      <section className="section" aria-label="Contact options">
        <div className="wrap">
          <h2>Start with the free Growth Review</h2>
          <p className="sec-lede">
            Send us your website and we will score it across SEO, your Google Business Profile,
            paid ads, your website, and social, each 1 to 10. You get a 5-page PDF with what we
            would fix first.
          </p>
          <p>
            <a className="btn btn-accent" href="/#contact">
              Get My Kekera Growth Review
            </a>
          </p>
          <p>
            Rather talk it through first?{" "}
            <a href="mailto:contact@kekerainc.com?subject=Growth%20call%20request">
              Book a Growth Call
            </a>
            .
          </p>
        </div>
      </section>

      <BlogFooter />
    </div>
  );
}
