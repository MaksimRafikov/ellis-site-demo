import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ minHeight: "80vh", display: "grid", placeItems: "center", padding: "120px var(--gutter)" }}>
      <div style={{ textAlign: "center" }}>
        <p className="eyebrow">404</p>
        <h1 className="h1">Страница не найдена</h1>
        <p className="muted" style={{ margin: "1rem 0 2rem" }}>
          Возможно, она появится в следующей версии сайта.
        </p>
        <Link className="btn btn-main" href="/">
          На главную
        </Link>
      </div>
    </section>
  );
}
