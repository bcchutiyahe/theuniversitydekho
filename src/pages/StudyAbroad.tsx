import { GOOGLE_FORM_URL, WHATSAPP_URL } from "@/lib/constants";

const countries = [
  { flag: "🇬🇧", name: "United Kingdom", courses: "MBA, MSc, Engineering, Law, Medical", cities: "London, Manchester, Birmingham, Edinburgh", intake: "Sep & Jan" },
  { flag: "🇺🇸", name: "USA", courses: "CS, Business, Engineering, Arts", cities: "SAT/ACT/GRE/GMAT guidance", intake: "Fall & Spring" },
  { flag: "🇨🇦", name: "Canada", courses: "Business, IT, Healthcare, Engineering", cities: "PR-friendly", intake: "Sep, Jan, May" },
  { flag: "🇦🇺", name: "Australia", courses: "MBA, Engineering, Nursing, Hospitality", cities: "", intake: "Feb & Jul" },
  { flag: "🇦🇪", name: "Dubai / UAE", courses: "MBA, Business, Hospitality", cities: "No IELTS options", intake: "Sep & Feb" },
  { flag: "🌍", name: "Others", courses: "Malaysia, Singapore, Germany, New Zealand", cities: "", intake: "Various" },
];

const StudyAbroad = () => (
  <div>
    <section className="bg-navy-gradient py-14 md:py-20">
      <div className="container text-center">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">Study Abroad</h1>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto">We help students with international admissions — country selection, documentation, visa guidance. All free.</p>
      </div>
    </section>

    <section className="py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.map(c => (
            <div key={c.name} className="bg-card rounded-lg p-6 card-shadow card-hover border">
              <div className="text-4xl mb-3">{c.flag}</div>
              <h3 className="font-bold text-lg mb-2">{c.name}</h3>
              <p className="text-sm text-muted-foreground mb-1"><strong>Courses:</strong> {c.courses}</p>
              {c.cities && <p className="text-sm text-muted-foreground mb-1">{c.cities}</p>}
              <p className="text-sm text-muted-foreground"><strong>Intake:</strong> {c.intake}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-12 bg-muted">
      <div className="container">
        <h2 className="text-2xl font-heading font-bold text-center mb-8">How We Help</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { step: "1", title: "Country & University Selection", desc: "We match you with the right destination." },
            { step: "2", title: "Application & Documentation", desc: "SOP, LOR, Visa — we handle it all." },
            { step: "3", title: "Pre-departure Support", desc: "Everything you need before you fly." },
          ].map(s => (
            <div key={s.step} className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-3">{s.step}</div>
              <h3 className="font-bold mb-1">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-navy-gradient py-14">
      <div className="container text-center">
        <h2 className="text-2xl font-heading font-bold text-primary-foreground mb-4">Start Your International Journey</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-orange text-secondary-foreground rounded-full font-bold hover:bg-orange-light transition-colors">Get Free Counselling →</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="px-8 py-4 border-2 border-primary-foreground/30 text-primary-foreground rounded-full font-bold hover:border-orange hover:text-orange transition-colors">💬 WhatsApp Us</a>
        </div>
      </div>
    </section>
  </div>
);

export default StudyAbroad;
