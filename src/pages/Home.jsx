import { Link } from "react-router-dom";
import { HOME_SUBJECTS, SUBJECTS } from "../data";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <div className="shell">
      <main className="home">
        <h1 className="sr-only">Choose a subject</h1>
        <nav className="shelf" aria-label="Subjects">
          {HOME_SUBJECTS.map((slug) => (
            <Link key={slug} to={`/${slug}`} className="book">
              <img src={SUBJECTS[slug].cover} alt="" />
              <span>{SUBJECTS[slug].title}</span>
            </Link>
          ))}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
