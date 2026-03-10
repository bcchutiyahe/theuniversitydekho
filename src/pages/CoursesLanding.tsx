import { Link } from "react-router-dom";

const courses = [
  { name: "MBA & PGDM", to: "/courses/mba", icon: "📊", desc: "India's top management programs across 20+ specializations." },
  { name: "BBA", to: "/courses/bba", icon: "💼", desc: "Kickstart your management career with the right specialization." },
  { name: "B.Tech & Engineering", to: "/courses/btech", icon: "⚙️", desc: "CSE, AI, Mechanical, Civil and 10+ branches." },
  { name: "BCA & BSc", to: "/courses/bca-bsc", icon: "💻", desc: "Science and computer programs with modern specializations." },
  { name: "BCom & Commerce", to: "/courses/bcom", icon: "📈", desc: "Commerce programs with finance, taxation and more." },
  { name: "BA & Humanities", to: "/courses/ba", icon: "📚", desc: "Arts, humanities, journalism, and social sciences." },
  { name: "Law", to: "/courses/law", icon: "⚖️", desc: "Integrated and standalone law programs at top universities." },
  { name: "Medical & Health Sciences", to: "/courses/medical", icon: "🏥", desc: "MBBS, BDS, Nursing, Pharmacy and allied health." },
  { name: "Design & Creative", to: "/courses/design", icon: "🎨", desc: "Design, animation, film, fashion and creative arts." },
  { name: "Education", to: "/courses/education", icon: "🍎", desc: "B.Ed, M.Ed, D.El.Ed and teaching programs." },
  { name: "Postgraduate", to: "/courses/postgraduate", icon: "🎓", desc: "MA, MSc, MTech, MCA and all PG programs." },
  { name: "Study Abroad", to: "/study-abroad", icon: "🌍", desc: "UK, USA, Canada, Australia, Dubai admissions." },
];

const CoursesLanding = () => (
  <div>
    <section className="bg-navy-gradient py-14 md:py-20">
      <div className="container text-center">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">Explore All Courses</h1>
        <p className="text-primary-foreground/80 max-w-xl mx-auto">Find the right course for your career. We guide you through 45+ programs — completely free.</p>
      </div>
    </section>
    <section className="py-12">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(c => (
            <Link key={c.to} to={c.to} className="bg-card rounded-lg p-6 card-shadow card-hover border group">
              <span className="text-3xl block mb-3">{c.icon}</span>
              <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{c.name}</h3>
              <p className="text-muted-foreground text-sm mb-3">{c.desc}</p>
              <span className="text-primary font-semibold text-sm inline-flex items-center gap-1">Explore →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default CoursesLanding;
