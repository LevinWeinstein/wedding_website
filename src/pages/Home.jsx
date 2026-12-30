import { paths } from '../paths';
import RegretsBanner from '../components/RegretsBanner';
import KeepInTouch from '../components/KeepInTouch';
import { SCRIPT_URL, SHOW_RSVP, SHOW_REGRETS, SHOW_KEEP_IN_TOUCH } from '../config';

export default function Home({ navigate, guests, setGuests }) {
  return (
    <div className="tab-pane home-pane">
      {SHOW_REGRETS && (
        <RegretsBanner guests={guests} SCRIPT_URL={SCRIPT_URL} />
      )}

      {SHOW_KEEP_IN_TOUCH && (
        <KeepInTouch guests={guests} setGuests={setGuests} SCRIPT_URL={SCRIPT_URL} />
      )}

      <p className="home-welcome">
        This is the official website for the wedding of Katie Gutierrez and Levin Weinstein. Welcome! Please click around - especially on <a href={paths.story} onClick={navigate}>our story</a>. (It's really good!)
      </p>

      <div className="wedding-day-summary">
        <h3>WEDDING DAY</h3>
        <p className="summary-date">JULY 24, 2027</p>
        <hr className="summary-hr" />
        <div className="ceremony-details">
          <h4>CEREMONY & RECEPTION</h4>
          <p>Ceremony at 4:00 PM with reception to follow.</p>
          <p>The Outdoor Art Club</p>
          <p>1 West Blithedale Avenue, Mill Valley, CA, 94941, United States</p>
        </div>
        <hr className="summary-hr" />
      </div>

      {SHOW_RSVP && (
        <div className="home-hero-actions">
          <a className="rsvp-hero-btn" href={paths.rsvp} onClick={navigate}>RSVP</a>
        </div>
      )}
    </div>
  );
}
