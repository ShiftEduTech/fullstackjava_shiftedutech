import { Phone, Mail, MapPin, Linkedin, Instagram, FileText } from 'lucide-react';
import { scrollToSection } from '../utils/scrollToSection';
import { SITE_CONFIG } from '../config/site';
import { trackEvent } from '../utils/analytics';

// Crawlable anchor links covering every major section on the single-page site
const FOOTER_LINKS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Trainer', sectionId: 'about' },
  { label: 'Curriculum', sectionId: 'courses' },
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Reviews', sectionId: 'testimonials' },
  { label: 'Placement', sectionId: 'placement' },
  { label: 'FAQs', sectionId: 'faq' },
  { label: 'Book Demo', sectionId: 'contact' },
] as const;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-gray-900 border-t border-gray-800 py-16 relative overflow-hidden"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Decorative glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-orange-500/10 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Brand tagline */}
        <div className="space-y-6 max-w-4xl mx-auto text-center">
          <blockquote>
            <p className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
              &ldquo;We Don&rsquo;t Just Teach Java&hellip;<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400">
                We Build Industry-Ready Developers.&rdquo;
              </span>
            </p>
            <cite className="mt-4 block text-sm text-gray-400 font-medium not-italic">— {SITE_CONFIG.brandName}</cite>
          </blockquote>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto rounded-full mt-8" aria-hidden="true" />
        </div>

        {/* Verified NAP, Socials & Resources */}
        <div className="mt-12 grid gap-8 md:grid-cols-3 text-gray-300 text-sm border-t border-gray-800 pt-10">
          <div>
            <h2 className="text-white font-bold uppercase tracking-wider text-xs mb-4">Contact</h2>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  onClick={() => trackEvent('phone_click', { contact_id: 'footer_phone' })}
                  className="inline-flex items-center gap-2 hover:text-orange-400 transition-colors"
                >
                  <Phone className="h-4 w-4 text-orange-400 flex-shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.supportEmailHref}
                  onClick={() => trackEvent('email_click', { contact_id: 'footer_support_email' })}
                  className="inline-flex items-center gap-2 hover:text-orange-400 transition-colors"
                >
                  <Mail className="h-4 w-4 text-orange-400 flex-shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.supportEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.hrEmailHref}
                  onClick={() => trackEvent('email_click', { contact_id: 'footer_hr_email' })}
                  className="inline-flex items-center gap-2 hover:text-orange-400 transition-colors"
                >
                  <Mail className="h-4 w-4 text-orange-400 flex-shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.hrEmail}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold uppercase tracking-wider text-xs mb-4">Locations</h2>
            <a
              href={SITE_CONFIG.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('map_click', { contact_id: 'footer_location' })}
              className="inline-flex items-start gap-2 hover:text-orange-400 transition-colors"
            >
              <MapPin className="h-4 w-4 text-orange-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Kondapur / KPHB, Hyderabad, Telangana<br />
                Eluru, Andhra Pradesh &amp; Live Online
              </span>
            </a>
          </div>

          <div>
            <h2 className="text-white font-bold uppercase tracking-wider text-xs mb-4">Resources &amp; Social</h2>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={SITE_CONFIG.roadmapPdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('roadmap_download', { asset: 'footer_roadmap_pdf' })}
                  className="inline-flex items-center gap-2 hover:text-orange-400 transition-colors"
                >
                  <FileText className="h-4 w-4 text-orange-400 flex-shrink-0" aria-hidden="true" />
                  <span>Full Stack Java Roadmap 2026 (PDF)</span>
                </a>
              </li>
              <li className="flex items-center gap-4 pt-1">
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('social_click', { network: 'linkedin', profile: 'footer' })}
                  className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
                  aria-label="ShiftEduTech on LinkedIn (opens in new tab)"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('social_click', { network: 'instagram', profile: 'footer' })}
                  className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
                  aria-label="ShiftEduTech on Instagram (opens in new tab)"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-gray-800 flex flex-col lg:flex-row items-center justify-between text-gray-400 text-sm font-medium gap-4">
          <p>&copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.</p>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {FOOTER_LINKS.map(({ label, sectionId }) => (
                <li key={sectionId}>
                  <a
                    href={`#${sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(sectionId);
                    }}
                    className="hover:text-orange-400 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

      </div>
    </footer>
  );
}
