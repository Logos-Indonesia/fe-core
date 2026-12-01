import { useEffect, useRef, useState, type ComponentProps } from "react";
import { Avatar, Button, DashboardShell, LiveClock } from "@logos-indonesia/fe-logos";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  GraduationCap,
  LayoutDashboard,
  ListVideo,
  Play,
  Target,
  X,
} from "lucide-react";
import workshop from "./assets/lokakarya.webp";
import training from "./assets/pelatihan.webp";
import discussion from "./assets/diskusi.webp";
import "./learning.css";

const courses = [
  {
    title: "Komunikasi untuk pemimpin",
    category: "Kepemimpinan",
    photo: workshop,
    done: 2,
    lessons: [
      [
        "Memahami peran pemimpin",
        "Tentukan satu tujuan tim sebelum menyusun pesan.",
      ],
      [
        "Mendengar secara aktif",
        "Ulangi inti pesan lawan bicara dengan kata-kata Anda sendiri sebelum menanggapi.",
      ],
      [
        "Memberi umpan balik",
        "Pilih satu percakapan tim. Catat situasinya, perilaku yang Anda amati, dan dampaknya. Akhiri dengan pertanyaan yang memberi ruang bagi rekan Anda untuk menanggapi.",
      ],
      [
        "Menyusun rencana komunikasi",
        "Susun agenda percakapan berikutnya. Tuliskan hasil yang ingin dicapai dan langkah tindak lanjut bersama.",
      ],
    ],
  },
  {
    title: "Mengenal potensi diri",
    category: "Pengembangan diri",
    photo: training,
    done: 1,
    lessons: [
      [
        "Peta kekuatan diri",
        "Catat tiga kegiatan yang membuat Anda merasa bersemangat.",
      ],
      [
        "Membaca pola kebiasaan",
        "Perhatikan situasi yang memudahkan Anda mempertahankan kebiasaan baik.",
      ],
      [
        "Menetapkan tujuan pribadi",
        "Pilih satu tujuan kecil dan jadwalkan waktu untuk mengevaluasinya.",
      ],
    ],
  },
  {
    title: "Dasar fasilitasi kelompok",
    category: "Kolaborasi",
    photo: discussion,
    done: 2,
    lessons: [
      [
        "Membuka diskusi",
        "Mulai dengan pertanyaan terbuka dan sepakati tujuan diskusi.",
      ],
      [
        "Merangkum kesepakatan",
        "Bacakan keputusan kelompok dan tentukan penanggung jawab tindak lanjut.",
      ],
    ],
  },
];
const agenda = [
  {
    day: 24,
    time: "10.00",
    title: "Praktik umpan balik",
    kind: "Lokakarya daring",
  },
  {
    day: 27,
    time: "14.00",
    title: "Refleksi bersama mentor",
    kind: "Diskusi kelompok",
  },
];
const nav = [
  { label: "Ringkasan", href: "#ringkasan", icon: LayoutDashboard },
  { label: "Kelas saya", href: "#layanan", icon: BookOpen },
  { label: "Agenda", href: "#agenda", icon: CalendarDays },
  { label: "Progres belajar", href: "#aktivitas", icon: Target },
  { label: "Katalog komponen", href: "/", icon: ArrowLeft },
];
function LearningLink({ children, href, ...props }: ComponentProps<"a">) {
  const Icon = nav.find((item) => item.href === href)?.icon ?? BookOpen;
  return (
    <a href={href} {...props}>
      <Icon size={18} aria-hidden />
      {children}
    </a>
  );
}

export function LearningDashboard() {
  const [section, setSection] = useState(location.hash || "#ringkasan");
  const [progress, setProgress] = useState(courses.map((c) => c.done));
  const [filter, setFilter] = useState("Semua");
  const [opened, setOpened] = useState(0);
  const [lesson, setLesson] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const update = () => setSection(location.hash || "#ringkasan");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const featuredIndex = courses.findIndex(
    (c, i) => progress[i] < c.lessons.length,
  );
  const featured = courses[featuredIndex];
  const learned = progress.reduce((sum, n) => sum + n, 0);
  const total = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completed = courses.filter(
    (c, i) => progress[i] === c.lessons.length,
  ).length;
  const current = courses[opened];
  function showCourse(index: number) {
    setOpened(index);
    setLesson(Math.min(progress[index], courses[index].lessons.length - 1));
    dialog.current?.showModal();
  }
  return (
    <main className="academy">
      <DashboardShell
        sidebar={{
          brand: "Logos Institute",
          items: nav.map(({ label, href }) => ({
            label,
            href,
            active: href === section,
          })),
          linkComponent: LearningLink,
        }}
      >
        <div className="academy-bar">
          <span>
            <GraduationCap size={19} /> Ruang belajar <ChevronRight size={14} />{" "}
            <b>Dasbor</b>
          </span>
          <div>
            <div className="academy-clock"><Clock3 aria-hidden size={15} /><LiveClock /></div>
            <span>Rani Putri</span>
            <Avatar name="Rani Putri" />
          </div>
        </div>
        <div className="academy-content" role="region" aria-label="Konten dasbor" tabIndex={0}>
          <header className="academy-greeting" id="ringkasan">
            <div>
              <h1>
                Selamat pagi, <em>Rani.</em>
              </h1>
              <p>
                {completed === courses.length
                  ? "Semua kelas Anda telah selesai."
                  : "Lanjutkan kelas Anda dan lihat jadwal belajar berikutnya."}
              </p>
            </div>
            <time dateTime="2026-11-22">
              <CalendarDays size={16} />
              22 November 2026
            </time>
          </header>
          <div className="learning-grid">
            <div className="learning-main">
              {featured && (
                <article
                  className="focus-course"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #102f37 3%, rgb(16 47 55 / .94) 33%, rgb(16 47 55 / .4) 75%),url(" +
                      featured.photo +
                      ")",
                  }}
                >
                  <span className="focus-label">
                    <span />
                    Terakhir dipelajari
                  </span>
                  <h2>{featured.title}</h2>
                  <p>
                    Modul {progress[featuredIndex] + 1} ·{" "}
                    {featured.lessons[progress[featuredIndex]][0]}
                  </p>
                  <Button onClick={() => showCourse(featuredIndex)}>
                    <Play size={15} fill="currentColor" /> Lanjut belajar
                  </Button>
                </article>
              )}
              <section id="layanan" className="class-library">
                <div className="section-head">
                  <h2>Kelas saya</h2>
                  <span>{courses.length} kelas</span>
                </div>
                <div
                  className="course-filters"
                  aria-label="Filter kelas"
                  role="group"
                >
                  {["Semua", "Berlangsung", "Selesai"].map((f) => (
                    <button
                      key={f}
                      aria-pressed={f === filter}
                      onClick={() => setFilter(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <div className="course-list">
                  {courses.map((c, i) => {
                    const done = progress[i] === c.lessons.length;
                    if (
                      (filter === "Selesai" && !done) ||
                      (filter === "Berlangsung" && done)
                    )
                      return null;
                    return (
                      <button
                        key={c.title}
                        className="course-row"
                        onClick={() => showCourse(i)}
                      >
                        <img src={c.photo} alt="" />
                        <span className="course-info">
                          <small>{c.category}</small>
                          <strong>{c.title}</strong>
                          <span>
                            {progress[i]} dari {c.lessons.length} modul
                          </span>
                        </span>
                        <span className="course-progress">
                          {done ? (
                            <>
                              <Check size={14} /> Selesai
                            </>
                          ) : (
                            Math.round((100 * progress[i]) / c.lessons.length) +
                            "%"
                          )}
                          <progress
                            value={progress[i]}
                            max={c.lessons.length}
                            aria-label={"Progres " + c.title}
                          />
                        </span>
                        <ChevronRight size={17} />
                      </button>
                    );
                  })}
                  {filter === "Berlangsung" && completed === courses.length && (
                    <p>Semua kelas sudah selesai.</p>
                  )}
                </div>
              </section>
            </div>
            <div className="learning-rail">
              <section className="learning-summary" id="aktivitas">
                <div className="section-head">
                  <h2>Progres belajar</h2>
                  <Target size={20} />
                </div>
                <div className="summary-core">
                  <div
                    className="progress-ring"
                    style={{
                      background:
                        "conic-gradient(var(--academy-green) " +
                        (100 * learned) / total +
                        "%, #d8e5db 0)",
                    }}
                  >
                    <strong>{Math.round((100 * learned) / total)}%</strong>
                  </div>
                  <div>
                    <b>
                      {learned} dari {total} modul
                    </b>
                    <small>telah dipelajari</small>
                  </div>
                </div>
                <div className="summary-bottom">
                  <GraduationCap size={18} />
                  {completed} kelas selesai
                </div>
              </section>
              <section id="agenda" className="learning-agenda">
                <div className="section-head">
                  <h2>Agenda terdekat</h2>
                  <CalendarDays size={19} />
                </div>
                {agenda.map((a) => (
                  <div className="agenda-row" key={a.day}>
                    <time dateTime={"2026-11-" + a.day}>
                      <small>Nov</small>
                      <strong>{a.day}</strong>
                    </time>
                    <div>
                      <small>{a.kind}</small>
                      <b>{a.title}</b>
                      <span>
                        <Clock3 size={13} />
                        {a.time} WITA
                      </span>
                    </div>
                  </div>
                ))}
              </section>
            </div>
          </div>
        </div>
        <dialog
          ref={dialog}
          className="lesson-dialog"
          aria-labelledby="lesson-title"
        >
          <button
            aria-label="Tutup materi"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
          <small>
            <ListVideo size={16} />
            {current.title}
          </small>
          <p>
            Modul {lesson + 1} dari {current.lessons.length}
          </p>
          <h2 id="lesson-title">{current.lessons[lesson][0]}</h2>
          <p>{current.lessons[lesson][1]}</p>
          <div>
            {lesson > 0 && (
              <Button variant="secondary" onClick={() => setLesson(lesson - 1)}>
                Sebelumnya
              </Button>
            )}
            {lesson === progress[opened] ? (
              <Button
                onClick={() => {
                  setProgress((prev) =>
                    prev.map((n, i) =>
                      i === opened ? Math.max(n, lesson + 1) : n,
                    ),
                  );
                  if (lesson + 1 < current.lessons.length)
                    setLesson(lesson + 1);
                  else dialog.current?.close();
                }}
              >
                Tandai selesai
              </Button>
            ) : lesson + 1 < current.lessons.length ? (
              <Button onClick={() => setLesson(lesson + 1)}>
                Modul berikutnya
              </Button>
            ) : (
              <Button onClick={() => dialog.current?.close()}>
                Kembali ke dasbor
              </Button>
            )}
          </div>
        </dialog>
      </DashboardShell>
    </main>
  );
}
