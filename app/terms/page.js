export const metadata = {
  title: "Terms",
  description: "Terms for using Noah Krynicki’s personal portfolio website.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <main className="legalPage">
      <nav className="galleryNav"><div className="shell"><a href="/">Noah Krynicki</a><a href="/projects">Projects</a></div></nav>
      <article className="legalCard shell">
        <span className="label">SITE TERMS</span>
        <h1>Terms</h1>
        <p><strong>Last updated December 9, 2026.</strong> This is a personal portfolio that shares information about my work, experience, and projects. The site does not sell products, take payments, or accept service bookings.</p>
        <h2>Information and project links</h2>
        <p>Portfolio content is provided for general information and may change as projects develop. Project status and descriptions reflect my current understanding. Links to external services open sites that have their own terms and policies.</p>
        <h2>Contact</h2>
        <p>For a question about the site or its content, email <a href="mailto:noahwkry@gmail.com">noahwkry@gmail.com</a>.</p>
      </article>
    </main>
  );
}
