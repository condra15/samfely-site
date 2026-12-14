import RainbowText from './RainbowText';
import { DONATE_HREF, DONATE_IS_EXTERNAL, PUBLIC_EMAIL } from '../siteConfig';
import './DonateSection.css';

export default function DonateSection() {
  const external = DONATE_IS_EXTERNAL ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <section className="donate-section section-wb" id="donate">
      <div className="container donate-content">
        <h2 className="donate-title chalk-heading"><RainbowText text="Support our scholars" /></h2>
        <p className="donate-text">Samfely keeps afterschool free for Brooklyn families. Your gift pays for homework help, robotics kits, art supplies and field trips that turn the city into a classroom.</p>
        <a href={DONATE_HREF} className="btn-donate" {...external}>Donate</a>
        <p className="donate-note">
          Samfely is a 501(c)(3) nonprofit, so donations are tax-deductible to the extent allowed by law.
          Questions about giving? Email <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>.
        </p>
      </div>
    </section>
  );
}
