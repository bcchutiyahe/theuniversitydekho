import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { GOOGLE_FORM_URL } from "@/lib/constants";
import logo from "@/assets/logo.png";

const courseLinks = [
  { label: "MBA & PGDM", to: "/courses/mba" },
  { label: "BBA", to: "/courses/bba" },
  { label: "B.Tech & Engineering", to: "/courses/btech" },
  { label: "BCA & BSc", to: "/courses/bca-bsc" },
  { label: "BCom & Commerce", to: "/courses/bcom" },
  { label: "BA & Humanities", to: "/courses/ba" },
  { label: "Law", to: "/courses/law" },
  { label: "Medical & Health Sciences", to: "/courses/medical" },
  { label: "Design & Creative", to: "/courses/design" },
  { label: "Education", to: "/courses/education" },
  { label: "Postgraduate", to: "/courses/postgraduate" },
];

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Universities", to: "/universities" },
  { label: "Study Abroad", to: "/study-abroad" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-navy shadow-lg">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="The University Dekho Logo" className="h-10 w-auto" />
          <span className="text-xl font-heading font-bold text-primary-foreground">The University Dekho</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.slice(0, 1).map(l => (
            <Link key={l.to} to={l.to} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(l.to) ? 'text-orange' : 'text-primary-foreground/90 hover:text-orange'}`}>
              {l.label}
            </Link>
          ))}

          {/* Courses dropdown */}
          <div className="relative group">
            <Link to="/courses" className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname.startsWith('/courses') ? 'text-orange' : 'text-primary-foreground/90 hover:text-orange'}`}>
              Courses <ChevronDown className="w-3.5 h-3.5" />
            </Link>
            <div className="absolute top-full left-0 pt-1 hidden group-hover:block">
              <div className="bg-card rounded-lg shadow-xl border py-2 w-56">
                {courseLinks.map(c => (
                  <Link key={c.to} to={c.to} className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors">
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navLinks.slice(1).map(l => (
            <Link key={l.to} to={l.to} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(l.to) ? 'text-orange' : 'text-primary-foreground/90 hover:text-orange'}`}>
              {l.label}
            </Link>
          ))}

          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="ml-3 px-5 py-2 bg-orange text-secondary-foreground rounded-full text-sm font-semibold hover:bg-orange-light transition-colors">
            Get Free Counselling
          </a>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-primary-foreground p-2">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-dark border-t border-navy-light/20 pb-4">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block px-6 py-3 text-primary-foreground hover:text-orange">Home</Link>

          <button onClick={() => setCoursesOpen(!coursesOpen)} className="flex items-center justify-between w-full px-6 py-3 text-primary-foreground hover:text-orange">
            Courses <ChevronDown className={`w-4 h-4 transition-transform ${coursesOpen ? 'rotate-180' : ''}`} />
          </button>
          {coursesOpen && (
            <div className="pl-10 space-y-1">
              <Link to="/courses" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-primary-foreground/80 hover:text-orange">All Courses</Link>
              {courseLinks.map(c => (
                <Link key={c.to} to={c.to} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-primary-foreground/80 hover:text-orange">{c.label}</Link>
              ))}
            </div>
          )}

          {navLinks.slice(1).map(l => (
            <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="block px-6 py-3 text-primary-foreground hover:text-orange">{l.label}</Link>
          ))}

          <div className="px-6 pt-3">
            <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="block text-center px-5 py-3 bg-orange text-secondary-foreground rounded-full font-semibold">
              Get Free Counselling
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
