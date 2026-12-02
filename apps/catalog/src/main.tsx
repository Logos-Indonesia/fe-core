import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import { Button, Input } from "@logos-indonesia/fe-logos";
import "@logos-indonesia/fe-logos/styles.css";
import { examples } from "./examples";
import source from "./examples.tsx?raw";
import { demo } from "./demo";
import "./site.css";
import { LearningDashboard } from "./LearningDashboard";

type Name = keyof typeof examples;
const groups: { title: string; names: Name[] }[] = [
  {
    title: "Atoms",
    names: [
      "Button",
      "IconButton",
      "Input",
      "PasswordInput",
      "OtpInput",
      "Select",
      "Checkbox",
      "Badge",
      "Avatar",
      "Spinner",
      "Divider",
      "LiveClock",
    ],
  },
  {
    title: "Molecules",
    names: [
      "FormField",
      "Alert",
      "NavItem",
      "ProfileSummary",
      "ServiceCard",
      "AgendaItem",
      "EmptyState",
    ],
  },
  {
    title: "Organisms",
    names: [
      "Card",
      "PageHeader",
      "Sidebar",
      "DashboardHeader",
      "ServiceGrid",
      "AgendaList",
      "ActivityList",
    ],
  },
  { title: "Templates", names: ["DashboardShell", "UserDashboard"] },
];
const names = Object.keys(examples) as Name[];
function snippet(name: Name) {
  const start = source.indexOf("\n  " + name + ":");
  const expression = source
    .slice(start + name.length + 4)
    .split(/\n  \w+:|\n};/)[0];
  const jsx = expression.trim().replace(/,$/, "");
  const tags = new Set(
    Array.from(jsx.matchAll(/<([A-Z]\w*)\b/g), (match) => match[1]),
  );
  const imports = names.filter((component) => tags.has(component));
  const fixture = jsx.includes("demo")
    ? "\nconst demo = " + JSON.stringify(demo, null, 2) + ";\n"
    : "";
  return (
    "import { " +
    imports.join(", ") +
    ' } from "@logos-indonesia/fe-logos";\nimport "@logos-indonesia/fe-logos/styles.css";\n' +
    fixture +
    "\nexport default function Contoh() {\n  return (" +
    jsx +
    ");\n}"
  );
}
function Specimen({ name }: { name: Name }) {
  const [copied, setCopied] = useState("");
  const code = snippet(name);
  return (
    <article className="spec" id={"spec-" + name}>
      <header>
        <h3>{name}</h3>
        <span>React</span>
      </header>
      <div className="stage">{examples[name]}</div>
      <details>
        <summary>Contoh kode</summary>
        <button
          className="copy"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setCopied("Tersalin");
            } catch {
              setCopied("Pilih dan salin kode di bawah");
            }
          }}
        >
          Salin kode
        </button>
        <span role="status">{copied}</span>
        <pre>
          <code>{code}</code>
        </pre>
      </details>
    </article>
  );
}
const palette = [
  ["Kertas", "#F8F7F2"],
  ["Tinta", "#17212B"],
  ["Kobalt", "#3763E6"],
  ["Teal", "#0E8C7F"],
];
function Foundation() {
  const [brand, setBrand] = useState(false);
  return (
    <section className="foundation" id="fondasi">
      <h2>Fondasi visual</h2>
      <div className="swatches">
        {palette.map(([label, color]) => (
          <div key={label}>
            <i style={{ background: color }} />
            <strong>{label}</strong>
            <code>{color}</code>
          </div>
        ))}
      </div>
      <div className="theme-test">
        <label>
          <input
            type="checkbox"
            checked={brand}
            onChange={(e) => setBrand(e.target.checked)}
          />{" "}
          Ganti token warna tombol
        </label>
        <div
          style={
            brand
              ? ({
                  "--logos-color-action-primary": "#284fae",
                } as React.CSSProperties)
              : undefined
          }
        >
          <Button>Contoh tombol</Button>
        </div>
      </div>
    </section>
  );
}
function Cover() {
  return (
    <section className="cover">
      <div>
        <span className="eyebrow">Logos Design System</span>
        <h1>
          Pustaka <em>komponen.</em>
        </h1>
        <p>
          Fondasi visual dan komponen React untuk membangun antarmuka lintas
          produk Logos.
        </p>
        <a className="portal-link" href="/contoh/dasbor">
          Lihat contoh dasbor
        </a>
      </div>
      <div className="print" aria-hidden="true">
        <div className="print-ring ring-one" />
        <div className="print-ring ring-two" />
        <div className="print-ring ring-three" />
        <div className="print-footer">
          <b>Logos</b>
          <span>Design System</span>
        </div>
      </div>
    </section>
  );
}
function Catalog() {
  const [query, setQuery] = useState("");
  const matches = (name: string) =>
    name.toLowerCase().includes(query.trim().toLowerCase());
  return (
    <main className="catalog">
      <Cover />
      <div className="catalog-columns">
        <aside className="catalog-index">
          <label htmlFor="search">Cari komponen</label>
          <Input
            id="search"
            type="search"
            placeholder="Nama komponen…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <nav aria-label="Indeks komponen">
            <a href="#fondasi">Fondasi visual</a>
            {groups.map((g) => (
              <div key={g.title}>
                {g.names.some(matches) && (
                  <>
                    <b>{g.title}</b>
                    {g.names.filter(matches).map((name) => (
                      <a key={name} href={"#spec-" + name}>
                        {name}
                      </a>
                    ))}
                  </>
                )}
              </div>
            ))}
          </nav>
        </aside>
        <div className="samples">
          {!query.trim() && <Foundation />}
          {groups.map(
            (g) =>
              g.names.some(matches) && (
                <section key={g.title}>
                  <h2>{g.title}</h2>
                  {g.names.filter(matches).map((name) => (
                    <Specimen key={name} name={name} />
                  ))}
                </section>
              ),
          )}
          {!names.some(matches) && (
            <p role="status">Komponen tidak ditemukan. Coba nama lain.</p>
          )}
        </div>
      </div>
    </main>
  );
}
function App() {
  const portal = location.pathname.replace(/\/$/, "") === "/contoh/dasbor";
  useEffect(() => {
    document.title = portal
      ? "Dasbor belajar · Logos Institute"
      : "Pustaka komponen · Fe Logos";
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [portal]);
  if (portal) return <LearningDashboard />;
  return (
    <>
      <header className="mast">
        <a className="wordmark" href="/">
          Logos<span>/</span>
          <small>Design System</small>
        </a>
        <nav aria-label="Navigasi utama">
          <a aria-current={!portal ? "page" : undefined} href="/">
            Komponen
          </a>
          <a aria-current={portal ? "page" : undefined} href="/contoh/dasbor">
            Dasbor
          </a>
        </nav>
      </header>
      <Catalog />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
