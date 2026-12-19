import { Link, Navigate, useParams } from "react-router-dom";
import { SUBJECTS } from "../data";
import Footer from "../components/Footer.jsx";

export default function Subject() {
  const { subject } = useParams();
  const info = SUBJECTS[subject];

  if (!info) return <Navigate to="/" replace />;

  return (
    <div className="shell subject" style={{ "--accent": info.color }}>
      <header className="bar">
        <Link to="/" className="back">
          ‹ Subjects
        </Link>
        <h1>{info.title}</h1>
      </header>

      {info.pages ? (
        <main className="pages">
          {info.pages.map((page, i) => (
            <figure className="page" key={page.src}>
              <img
                src={page.src}
                width={page.w}
                height={page.h}
                alt={`${info.title} study page ${i + 1}`}
                loading={i < 2 ? "eager" : "lazy"}
                decoding="async"
              />
              <figcaption>
                Page {i + 1} of {info.pages.length}
              </figcaption>
            </figure>
          ))}
        </main>
      ) : (
        <main className="unavailable">
          <p>This subject is currently not available.</p>
        </main>
      )}

      <Footer />
    </div>
  );
}
