import { Link } from "react-router-dom";
import { GOOGLE_FORM_URL } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

interface CoursePageProps {
  title: string;
  intro: string;
  sections: { heading: string; items: string[] }[];
  universities: { region: string; names: string[] }[];
}

const CoursePage = ({ title, intro, sections, universities }: CoursePageProps) => (
  <div>
    {/* Hero */}
    <section className="bg-navy-gradient py-14 md:py-20">
      <div className="container text-center">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">{title}</h1>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto">{intro}</p>
        <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-6 px-8 py-3 bg-orange text-secondary-foreground rounded-full font-bold hover:bg-orange-light transition-colors">
          Get Free Counselling →
        </a>
      </div>
    </section>

    {/* Sections */}
    {sections.map((s, i) => (
      <section key={s.heading} className={`py-12 ${i % 2 === 0 ? '' : 'bg-muted'}`}>
        <div className="container">
          <h2 className="text-xl md:text-2xl font-heading font-bold mb-6">{s.heading}</h2>
          <div className="flex flex-wrap gap-3">
            {s.items.map(item => (
              <span key={item} className="px-4 py-2 bg-card border rounded-full text-sm font-medium card-hover">{item}</span>
            ))}
          </div>
        </div>
      </section>
    ))}

    {/* Universities */}
    <section className="py-12 bg-muted">
      <div className="container">
        <h2 className="text-xl md:text-2xl font-heading font-bold mb-6">Partner Universities</h2>
        {universities.map(u => (
          <div key={u.region} className="mb-6">
            <h3 className="font-semibold text-primary mb-3">{u.region}</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {u.names.map(n => (
                <div key={n} className="border-2 border-gold/40 rounded-lg p-3 text-sm font-medium bg-card card-hover text-center">{n}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="bg-navy-gradient py-14">
      <div className="container text-center">
        <h2 className="text-2xl font-heading font-bold text-primary-foreground mb-4">Ready to Get Started?</h2>
        <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-orange text-secondary-foreground rounded-full font-bold hover:bg-orange-light transition-colors">
          Get Free Counselling →
        </a>
      </div>
    </section>
  </div>
);

export default CoursePage;
