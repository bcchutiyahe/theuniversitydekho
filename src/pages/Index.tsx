import { Link } from "react-router-dom";
import { GOOGLE_FORM_URL, WHATSAPP_URL, PHONE_NUMBER } from "@/lib/constants";
import { GraduationCap, Building2, ClipboardList, Handshake, Globe, MapPin, Star, Phone, ArrowRight, CheckCircle } from "lucide-react";

const trustStats = [
  { label: "13+ Years", icon: "🏛️" },
  { label: "90+ Partner Universities", icon: "🎓" },
  { label: "10,000+ Students Guided", icon: "👨‍🎓" },
  { label: "100% Free", icon: "✅" },
];

const courseCards = [
  { name: "MBA & PGDM", to: "/courses/mba", icon: "📊" },
  { name: "BBA", to: "/courses/bba", icon: "💼" },
  { name: "B.Tech & Engineering", to: "/courses/btech", icon: "⚙️" },
  { name: "BCA & BSc", to: "/courses/bca-bsc", icon: "💻" },
  { name: "BCom & Commerce", to: "/courses/bcom", icon: "📈" },
  { name: "BA & Humanities", to: "/courses/ba", icon: "📚" },
  { name: "Law", to: "/courses/law", icon: "⚖️" },
  { name: "Medical & Health Sciences", to: "/courses/medical", icon: "🏥" },
  { name: "Design & Creative", to: "/courses/design", icon: "🎨" },
  { name: "Education", to: "/courses/education", icon: "🍎" },
  { name: "Postgraduate", to: "/courses/postgraduate", icon: "🎓" },
  { name: "Study Abroad", to: "/study-abroad", icon: "🌍" },
];

const whyUs = [
  { icon: <GraduationCap className="w-8 h-8" />, title: "100% Free Service", desc: "Expert guidance at zero cost to students." },
  { icon: <Building2 className="w-8 h-8" />, title: "100+ Partner Universities", desc: "MOU-backed partnerships across India & abroad." },
  { icon: <ClipboardList className="w-8 h-8" />, title: "End-to-End Support", desc: "From form filling to admission day." },
  { icon: <Handshake className="w-8 h-8" />, title: "Physical Presence", desc: "Counsellors present at colleges on admission day." },
  { icon: <Globe className="w-8 h-8" />, title: "PAN India + Global", desc: "Nationwide and international university partnerships." },
  { icon: <MapPin className="w-8 h-8" />, title: "13+ Years of Trust", desc: "Founded in 2012. MSME registered." },
];

const partnerUniversities = [
  "Sage University", "Renaissance University", "Vaishnav University", "Avantika University",
  "Alliance University", "LNCT University", "Chameli Devi Institute", "Malwa Institute",
  "IPS Academy", "Medicaps University", "Bennett University", "GD Goenka University",
];

const testimonials = [
  { name: "Megha Patidar", location: "Khandwa", course: "MBA — Sage University", text: "The University Dekho compared every MBA option for me and helped me secure admission at a top university in Indore. Honest, detailed, and completely free." },
  { name: "Surabhi Kadam", location: "Indore", course: "BBA — Vaishnav University", text: "As a first-generation college student I had no idea how admissions worked. They walked me through everything and even had a counsellor physically present at the college on my admission day." },
  { name: "Ashwin Patil", location: "Ratlam", course: "BBA — Avantika University", text: "I wanted to study Law but had no idea where to begin. They gave me a clear comparison and helped me get admitted to my first choice — all for free." },
  { name: "Amol Sanger", location: "Dewas", course: "BE — Swami Vivekanand College", text: "I was planning to study abroad with no clue about the process. The University Dekho guided me through UK university options and made it completely manageable." },
];

const Index = () => (
  <div>
    {/* Hero */}
    <section className="bg-navy-gradient py-20 md:py-28 px-4">
      <div className="container text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6 animate-fade-in-up">
          Your Dream College. Our Guidance. Zero Cost.
        </h1>
        <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-8" style={{ animationDelay: "0.2s" }}>
          Expert admission counselling for 45+ courses across India and the world. Completely free, always.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-orange text-secondary-foreground rounded-full font-bold text-lg hover:bg-orange-light transition-colors">
            Get Free Counselling →
          </a>
          <a href={`tel:${PHONE_NUMBER}`} className="px-8 py-4 border-2 border-primary-foreground/30 text-primary-foreground rounded-full font-bold text-lg hover:border-orange hover:text-orange transition-colors flex items-center justify-center gap-2">
            <Phone className="w-5 h-5" /> Call Us Now
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {trustStats.map(s => (
            <div key={s.label} className="flex items-center gap-2 text-primary-foreground/80 text-sm md:text-base">
              <span className="text-xl">{s.icon}</span> {s.label}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* How It Works */}
    <section className="py-16 bg-muted">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-center mb-10">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { step: "1", title: "Fill the Form", desc: "Takes just 30 seconds" },
            { step: "2", title: "Free Call Within 24hrs", desc: "Our expert calls you" },
            { step: "3", title: "Get Admitted", desc: "We handle everything" },
          ].map(s => (
            <div key={s.step} className="text-center">
              <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-3">{s.step}</div>
              <h3 className="font-bold text-lg mb-1">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Course Cards */}
    <section className="py-16">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-center mb-10">Explore Courses</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {courseCards.map(c => (
            <Link key={c.to} to={c.to} className="bg-card rounded-lg p-5 text-center card-shadow card-hover border">
              <span className="text-3xl block mb-2">{c.icon}</span>
              <span className="font-semibold text-sm">{c.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Why Us */}
    <section className="py-16 bg-muted">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-center mb-10">Why Choose Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map(w => (
            <div key={w.title} className="bg-card rounded-lg p-6 card-shadow card-hover border">
              <div className="text-primary mb-3">{w.icon}</div>
              <h3 className="font-bold text-lg mb-1">{w.title}</h3>
              <p className="text-muted-foreground text-sm">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Partner Universities */}
    <section className="py-16">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-center mb-10">Our Partner Universities</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {partnerUniversities.map(u => (
            <div key={u} className="border-2 border-gold/40 rounded-lg p-4 text-center text-sm font-medium card-hover bg-card">
              {u}
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link to="/universities" className="text-primary font-semibold hover:text-orange transition-colors inline-flex items-center gap-1">
            View All Universities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-16 bg-muted">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-center mb-10">What Our Students Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="bg-card rounded-lg p-6 card-shadow border">
              <div className="flex gap-1 text-orange mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-muted-foreground text-sm mb-4">"{t.text}"</p>
              <div>
                <p className="font-bold text-sm">{t.name}, {t.location}</p>
                <p className="text-xs text-muted-foreground">{t.course}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Coverage */}
    <section className="py-12">
      <div className="container">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-center">
          <div><span className="text-3xl block mb-1">🇮🇳</span><span className="font-semibold text-sm">PAN India</span></div>
          <div><span className="text-3xl block mb-1">🌍</span><span className="font-semibold text-sm">UK, USA, Canada, Australia, Dubai</span></div>
          <div><span className="text-3xl block mb-1">📍</span><span className="font-semibold text-sm">Indore Walk-in</span></div>
        </div>
      </div>
    </section>

    {/* Lead Section */}
    <section className="bg-navy-gradient py-16">
      <div className="container text-center">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-4">Start Your Admission Journey — It's Free</h2>
        <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">Fill the form and get expert guidance within 24 hours. No cost, no obligation.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-orange text-secondary-foreground rounded-full font-bold hover:bg-orange-light transition-colors">
            Fill Counselling Form →
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="px-8 py-4 border-2 border-primary-foreground/30 text-primary-foreground rounded-full font-bold hover:border-orange hover:text-orange transition-colors">
            💬 WhatsApp Us
          </a>
        </div>
      </div>
    </section>

    {/* About Snippet */}
    <section className="py-16">
      <div className="container text-center max-w-2xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">About The University Dekho</h2>
        <p className="text-muted-foreground mb-6">Founded in 2012 by Mahesh Shukla. 100+ university tie-ups. MSME registered. Free for students. Always.</p>
        <Link to="/about" className="text-primary font-semibold hover:text-orange transition-colors inline-flex items-center gap-1">
          Learn More <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  </div>
);

export default Index;
