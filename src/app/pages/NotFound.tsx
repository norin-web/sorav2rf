import Btn from "../components/Btn";

export default function NotFound() {
  return (
    <section className="container notfound">
      <div style={{ display: "grid", gap: 20, justifyItems: "center" }}>
        <h1 className="h1 tone">Page not found</h1>
        <p className="lead">This page doesn’t exist. Head back to the start.</p>
        <Btn to="/">Back to home</Btn>
      </div>
    </section>
  );
}
