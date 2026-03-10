import { GOOGLE_FORM_URL, WHATSAPP_URL, PHONE_NUMBER, ADDRESS, OFFICE_HOURS } from "@/lib/constants";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

const Contact = () => (
  <div>
    <section className="bg-navy-gradient py-14 md:py-20">
      <div className="container text-center">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">Contact Us</h1>
        <p className="text-primary-foreground/80">Visit us, call us, or fill the form — we're here to help.</p>
      </div>
    </section>

    <section className="py-12">
      <div className="container max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-1">Office Address</h3>
                <p className="text-muted-foreground text-sm">{ADDRESS}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-1">Phone</h3>
                <a href={`tel:${PHONE_NUMBER}`} className="text-muted-foreground text-sm hover:text-primary">{PHONE_NUMBER}</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-1">WhatsApp</h3>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-muted-foreground text-sm hover:text-primary">Chat with us</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-1">Office Hours</h3>
                <p className="text-muted-foreground text-sm">{OFFICE_HOURS}</p>
              </div>
            </div>

            <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-3 bg-orange text-secondary-foreground rounded-full font-bold hover:bg-orange-light transition-colors">
              Fill Counselling Form →
            </a>
          </div>

          <div className="bg-muted rounded-lg overflow-hidden min-h-[300px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.2!2d75.8577!3d22.7196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQzJzEwLjYiTiA3NcKwNTEnMjcuNyJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 300 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Contact;
