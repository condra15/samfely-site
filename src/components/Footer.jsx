import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.png';
import { ORG_NAME, PUBLIC_EMAIL, PUBLIC_PHONE, PUBLIC_PHONE_TEL, ADDRESS_LINES, ENROLL_URL, VOLUNTEER_URL, DONATE_HREF, DONATE_IS_EXTERNAL, NAV_LINKS } from '../siteConfig';
import './Footer.css';

export default function Footer() {
  const external = DONATE_IS_EXTERNAL ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <img src={logoImg} alt="Samfely logo" className="footer-logo-img" />
              <span className="footer-logo">Samfely</span>
            </div>
            <p className="footer-tagline">Learning, Growing, & Leading</p>
            <address className="footer-address">
              {ORG_NAME}<br />
              {ADDRESS_LINES.map((line) => <span key={line}>{line}<br /></span>)}
              <a href={`mailto:${PUBLIC_EMAIL}`} className="footer-email">{PUBLIC_EMAIL}</a><br />
              <a href={PUBLIC_PHONE_TEL} className="footer-email">{PUBLIC_PHONE}</a>
            </address>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <h4 className="footer-col-title">Navigate</h4>
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="footer-link">{link.label}</Link>
            ))}
          </nav>
          <div className="footer-col">
            <h4 className="footer-col-title">Get involved</h4>
            <a href={ENROLL_URL} className="footer-link footer-enrollment-link" target="_blank" rel="noopener noreferrer">Enrollment form</a>
            <a href={VOLUNTEER_URL} className="footer-link footer-volunteer-link" target="_blank" rel="noopener noreferrer">Volunteer with us</a>
            <a href={DONATE_HREF} className="footer-link footer-donate-link" {...external}>Donate</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-nonprofit">Samfely is a 501(c)(3) nonprofit organization. Donations are tax-deductible to the extent allowed by law.</p>
          <p>&copy; {new Date().getFullYear()} {ORG_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
