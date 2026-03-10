import { useState } from "react";
import { GOOGLE_FORM_URL } from "@/lib/constants";

type Filter = "All" | "Indore" | "MP/Regional" | "National";

const universities: { name: string; location: string; tags: string[]; filter: Filter[] }[] = [
  // Indore
  ...["Sage University", "Vaishnav University", "Renaissance University", "LNCT University", "Chameli Devi Institute", "Malwa Institute", "IPS Academy", "Medicaps University", "Prestige University", "Jaipuria Institute", "Amity Business School", "Oriental College", "Graduate Business School", "Softvision College", "Aurobindo College", "Astral College", "Oxford College", "Arihant College", "Altius College", "ISBA College", "IMI College", "Jain Dewakar College", "Patel College", "BM College", "RD Memorial College", "Kewalshree College", "Modern College", "Vishishth School of Management", "New Era College Mhow", "Vikrant College", "Parijat College", "Gurukul College", "Indore Institute of Law", "Radiant Institute"].map(n => ({
    name: n, location: "Indore", tags: ["MBA", "BBA", "Law"], filter: ["All" as Filter, "Indore" as Filter],
  })),
  // MP/Regional
  ...([
    { name: "Avantika University Ujjain", location: "Ujjain, MP" },
    { name: "PIEMR Indore", location: "Indore, MP" },
    { name: "Renaissance College DAVV", location: "Indore, MP" },
  ] as const).map(u => ({ ...u, tags: ["MBA", "BBA", "Law"], filter: ["All" as Filter, "MP/Regional" as Filter] })),
  // National
  ...([
    { name: "Alliance University Bangalore", location: "Bangalore" },
    { name: "RV University Bangalore", location: "Bangalore" },
    { name: "GD Goenka University", location: "Gurugram" },
    { name: "SGT University", location: "Gurugram" },
    { name: "IILM", location: "Greater Noida" },
    { name: "Graphic Era University", location: "Dehradun" },
    { name: "Ganpat University", location: "Gujarat" },
    { name: "Karnavati University", location: "Gujarat" },
    { name: "SPSU", location: "Udaipur" },
    { name: "NIMS University", location: "Jaipur" },
    { name: "Bennett University", location: "Greater Noida" },
    { name: "ISMS Pune", location: "Pune" },
  ] as const).map(u => ({ ...u, tags: ["MBA", "B.Tech", "BBA"], filter: ["All" as Filter, "National" as Filter] })),
];

const filters: Filter[] = ["All", "Indore", "MP/Regional", "National"];

const UniversitiesPage = () => {
  const [active, setActive] = useState<Filter>("All");
  const filtered = universities.filter(u => u.filter.includes(active));

  return (
    <div>
      <section className="bg-navy-gradient py-14 md:py-20">
        <div className="container text-center">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">Our Partner Universities</h1>
          <p className="text-primary-foreground/80">90+ MOU-backed university partnerships across India and abroad.</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {filters.map(f => (
              <button key={f} onClick={() => setActive(f)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${active === f ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-primary/10'}`}>
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(u => (
              <div key={u.name} className="bg-card rounded-lg p-5 card-shadow card-hover border relative">
                <div className="absolute top-3 right-3 text-[10px] font-bold bg-gold/20 text-gold border border-gold/40 px-2 py-0.5 rounded-full">MOU Partner</div>
                <h3 className="font-bold text-sm mb-1 pr-20">{u.name}</h3>
                <p className="text-xs text-muted-foreground mb-2">📍 {u.location}</p>
                <div className="flex flex-wrap gap-1">
                  {u.tags.map(t => (
                    <span key={t} className="text-[10px] px-2 py-0.5 bg-muted rounded-full text-muted-foreground">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-gradient py-14">
        <div className="container text-center">
          <h2 className="text-2xl font-heading font-bold text-primary-foreground mb-4">Find Your Perfect University</h2>
          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-orange text-secondary-foreground rounded-full font-bold hover:bg-orange-light transition-colors">Get Free Counselling →</a>
        </div>
      </section>
    </div>
  );
};

export default UniversitiesPage;
