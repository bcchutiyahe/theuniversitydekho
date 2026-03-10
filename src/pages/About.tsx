import { GOOGLE_FORM_URL } from "@/lib/constants";
import { Heart, Eye, Shield } from "lucide-react";

const About = () => (
  <div>
    <section className="bg-navy-gradient py-14 md:py-20">
      <div className="container text-center">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">13 Years. 10,000+ Students. One Mission.</h1>
      </div>
    </section>

    <section className="py-12">
      <div className="container max-w-3xl">
        <p className="text-muted-foreground leading-relaxed mb-8">
          The University Dekho was founded in 2012 by Mahesh Shukla with one belief — every student deserves honest, expert guidance regardless of background or budget. From a small counselling initiative in Indore to a trusted PAN India and international partner with MOUs at 100+ universities. MSME registered. Free for students. Always.
        </p>

        {/* Founder */}
        <div className="bg-muted rounded-lg p-6 mb-8">
          <h2 className="font-heading font-bold text-xl mb-2">Mahesh Shukla</h2>
          <p className="text-muted-foreground text-sm">CEO & Owner | B.Tech IT | Founded 2012 | 13+ years of guiding students</p>
        </div>

        {/* Values */}
        <h2 className="text-2xl font-heading font-bold mb-6">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: <Heart className="w-6 h-6" />, title: "Honesty", desc: "We find the right fit, never push a college." },
            { icon: <Eye className="w-6 h-6" />, title: "Accessibility", desc: "Free for every student." },
            { icon: <Shield className="w-6 h-6" />, title: "Trust", desc: "Built on results, not promises." },
          ].map(v => (
            <div key={v.title} className="bg-card rounded-lg p-5 card-shadow border text-center">
              <div className="text-primary mx-auto mb-3 flex justify-center">{v.icon}</div>
              <h3 className="font-bold mb-1">{v.title}</h3>
              <p className="text-muted-foreground text-sm">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
          {["13+ Years", "100+ Universities", "10,000+ Students", "PAN India", "MSME Registered"].map(s => (
            <div key={s} className="bg-muted rounded-lg p-4">
              <span className="font-bold text-primary text-sm">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-navy-gradient py-14">
      <div className="container text-center">
        <h2 className="text-2xl font-heading font-bold text-primary-foreground mb-4">Ready to Begin?</h2>
        <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-orange text-secondary-foreground rounded-full font-bold hover:bg-orange-light transition-colors">Get Free Counselling →</a>
      </div>
    </section>
  </div>
);

export default About;
