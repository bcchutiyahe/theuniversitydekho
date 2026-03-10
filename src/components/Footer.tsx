import { Link } from "react-router-dom";
import { GOOGLE_FORM_URL, WHATSAPP_URL, PHONE_NUMBER, ADDRESS } from "@/lib/constants";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-navy text-primary-foreground">
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <img src={logo} alt="The University Dekho" className="h-10 w-10 rounded-full object-cover" />
            <h3 className="text-xl font-heading font-bold">The University Dekho</h3>
          </div>
          <p className="text-primary-foreground/70 text-sm italic mb-4">Shaping Careers, Building Tomorrow.</p>
          <p className="text-primary-foreground/60 text-sm">{ADDRESS}</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-3 text-orange">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[["Home","/"],["Universities","/universities"],["Study Abroad","/study-abroad"],["About","/about"],["Contact","/contact"]].map(([label,to]) => (
              <li key={to}><Link to={to} className="text-primary-foreground/70 hover:text-orange transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h4 className="font-semibold mb-3 text-orange">Courses</h4>
          <ul className="space-y-2 text-sm">
            {[["MBA & PGDM","/courses/mba"],["BBA","/courses/bba"],["B.Tech","/courses/btech"],["Law","/courses/law"],["Medical","/courses/medical"],["Study Abroad","/study-abroad"]].map(([label,to]) => (
              <li key={to}><Link to={to} className="text-primary-foreground/70 hover:text-orange transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-3 text-orange">Contact Us</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li>📞 <a href={`tel:${PHONE_NUMBER}`} className="hover:text-orange">{PHONE_NUMBER}</a></li>
            <li>💬 <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-orange">WhatsApp Us</a></li>
          </ul>
          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-5 py-2 bg-orange text-secondary-foreground rounded-full text-sm font-semibold hover:bg-orange-light transition-colors">
            Get Free Counselling
          </a>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center text-primary-foreground/50 text-sm">
        © 2026 The University Dekho. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
