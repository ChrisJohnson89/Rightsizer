export default function HomePage() {
  return (
    <main style={{ padding: "3rem", maxWidth: 720, margin: "0 auto" }}>
      <h1 style={{ marginBottom: "1rem" }}>RightSizer</h1>
      <p style={{ marginBottom: "0.75rem" }}>
        Stateless scaffold for generating EC2 right-sizing reports.
      </p>
      <p style={{ color: "#4b5563" }}>
        Business logic, templates, and schema-driven processing will be added in
        future phases. This build intentionally avoids persistence, external
        calls, and HTML generation beyond this placeholder.
      </p>
    </main>
  );
}
