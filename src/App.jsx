import React, { useState, useEffect } from 'react';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import './App.css';
import RsvpForm from './components/RsvpForm';
import RegretsBanner from './components/RegretsBanner';
import KeepInTouch from './components/KeepInTouch';

const SCRIPT_URL = import.meta.env.DEV ? '/sample-guests' : 'https://script.google.com/macros/s/AKfycbyvr8it1UNDgrvQmKOEoAsiBmTtg_LSlYgdUsshkpYqnQv26Wf3yAjxkeOekIxuUrMeGA/exec';

// Set to true to show the RSVP tab and the RSVP hero button
const SHOW_RSVP = true;

// Set to true to show the terracotta "Can't Attend? Let us know" banner on the Home page
const SHOW_REGRETS = false;

// Set to true to show the "Give us your email so we can keep in touch" banner on the Home page
const SHOW_KEEP_IN_TOUCH = false;

function BookingSteps({ code, rate, hasReservationsMenu }) {
  return (
    <>
      <p className="hotel-code">Wedding code <strong>{code}</strong></p>
      <ul className="booking-steps">
        <li>{hasReservationsMenu
          ? <>Click the <strong>Book a Room</strong> button in the middle of the page, or choose <strong>Reservations</strong> in the ☰ menu.</>
          : <>Choose <strong>Book a Room</strong>.</>}
        </li>
        <li>Enter your dates and select <strong>Find a Room</strong>.</li>
        <li>Under <strong>Add Code</strong>, choose <strong>Rate Access/Corporate Code</strong>.</li>
        <li>Enter <strong>{code}</strong>, click <strong>Continue</strong>, then <strong>Add</strong>.</li>
        <li>Select the <strong>{rate}</strong> rate.</li>
      </ul>
    </>
  );
}

const App = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [timeLeft, setTimeLeft] = useState({ days: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // Guests list state (fetched once at the top level and shared)
  const [guests, setGuests] = useState([]);
  const [isLoadingGuests, setIsLoadingGuests] = useState(true);

  useEffect(() => {
    // Fetch real guests from Google Sheets
    fetch(SCRIPT_URL)
      .then(res => res.json())
      .then(data => {
        setGuests(data);
        setIsLoadingGuests(false);
      })
      .catch(err => {
        console.error("Error fetching guests:", err);
        setIsLoadingGuests(false);
      });

    const weddingDate = new Date('2027-07-24T16:00:00-07:00').getTime();
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = weddingDate - now;
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24))
      });
    };
    updateCountdown();
    const timer = setInterval(updateCountdown, 86400000); // Update daily
    return () => clearInterval(timer);
  }, []);

  const tabs = SHOW_RSVP
    ? ['Home', 'Our Story', 'Photos', 'Travel', 'Registry', 'RSVP']
    : ['Home', 'Our Story', 'Photos', 'Travel', 'Registry'];

  const galleryPhotos = Array.from({ length: 17 }, (_, i) => ({
    src: `${import.meta.env.BASE_URL}images/gallery/photo_${i + 3}.jpg`
  }));

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
  };

  return (
    <div className="app-container">
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={galleryPhotos}
      />

      {isMenuOpen && (
        <div className="mobile-menu-overlay">
          <button className="close-menu" onClick={toggleMenu}>&times;</button>
          <div className="mobile-menu-links">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`mobile-nav-link ${activeTab === tab ? 'active' : ''}`}
                onClick={() => handleTabClick(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="border-frame">
        <div className="content-wrapper">
          <header className="header">
            <div className="mobile-header-top">
              <button className="hamburger-btn" onClick={toggleMenu}>
                <span></span>
                <span></span>
                <span></span>
              </button>
              <div className="mobile-title">
                {activeTab === 'Home' ? 'K&L' : activeTab}
              </div>
              <div className="spacer"></div>
            </div>

            <div className="bow-container">
              <img src={`${import.meta.env.BASE_URL}images/photo_2.jpg`} alt="Decorative Bow" className="header-bow" />
            </div>
            <h1 className="names-title">Katie & Levin</h1>
            <div className="header-details">
              <p className="desktop-details">JULY 24, 2027 • MILL VALLEY, CALIFORNIA</p>
              <p className="mobile-details">JULY 24, 2027 • MILL VALLEY, CALIFORNIA</p>
              <p>{timeLeft.days} DAYS TO GO!</p>
            </div>
          </header>

          <nav className="tab-nav desktop-nav">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`nav-link ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>

          <div className="tab-content">
            {activeTab === 'Home' && (
              <div className="tab-pane home-pane">
                {SHOW_REGRETS && (
                  <RegretsBanner guests={guests} SCRIPT_URL={SCRIPT_URL} />
                )}

                {SHOW_KEEP_IN_TOUCH && (
                  <KeepInTouch guests={guests} setGuests={setGuests} SCRIPT_URL={SCRIPT_URL} />
                )}

                <p className="home-welcome">
                  This is the official website for the wedding of Katie Gutierrez and Levin Weinstein. Welcome! Please click around - especially on <button type="button" onClick={() => setActiveTab('Our Story')}>our story</button>. (It's really good!)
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
                    <button className="rsvp-hero-btn" onClick={() => setActiveTab('RSVP')}>RSVP</button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'Our Story' && (
              <div className="tab-pane story-pane">
                <h2 className="story-title">LEVIN LOVES KATIE & KATIE LOVES LEVIN -- SUPREME!</h2>
                <div className="story-image-container">
                  <img src={`${import.meta.env.BASE_URL}images/photo_20.jpg`} alt="Katie and Levin on a cliff" className="main-story-image" />
                </div>
                <div className="story-verbatim-text">
                  <p>Katie and Levin's romance blossomed while they were living in San Francisco. Their first date was at Java Beach Cafe. Katie was there early; Levin ordered a BLT for breakfast. Engrossed in conversation, they walked on Ocean Beach down to The Cliff House and back multiple times over. Parting ways with a "we should do this again sometime," and they did.</p>
                  <p>After one such occasion, Levin "accidentally" left his jacket at Katie's apartment. They made plans to hang out again, and lo and behold he continued to "forget" the jacket. It hung on the back of Katie's door for months. The jacket would probably be hanging there to this day if not for Katie matching into a residency program in Seattle.</p>
                  <p>Katie found out she'd be heading to the PNW while sitting on one of those very same dunes where the pair had their first date. Before Katie even had the chance to process the information, let alone tell anyone, Levin had already applied for and secured a new job position in Seattle so he could go with her.</p>
                  <p>Since moving North, Katie and Levin found a home for themselves surrounded by flowers and filled it to the gills with photos, a Uhaul truck worth of trinkets, silly songs, and a little one-eyed dog named Twiggy.</p>
                  <p>In March 2026, Levin, Katie, and Twiggy drove down the coast to celebrate Katie's birthday. Little did she know that Levin was planning to bring her back to where it all started. Expecting to find a friend's bonfire, Katie turned around to find a kneeling Levin instead. They christened the union with a cold plunge into the ocean -- one of their favorite customs -- and thus began their happily ever after.</p>
                  <p>Levin and Katie can't wait to celebrate with you in July 2027!</p>
                </div>
              </div>
            )}

            {activeTab === 'Photos' && (
              <div className="tab-pane photos-pane">
                <div className="gallery-grid">
                  {galleryPhotos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="gallery-item"
                      onClick={() => {
                        setIndex(idx);
                        setOpen(true);
                      }}
                    >
                      <img src={photo.src} alt={`Wedding ${idx + 1}`} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'Travel' && (
              <div className="tab-pane travel-pane">
                <h2 className="section-title">Where to stay</h2>
                <p>We’ve arranged <strong>10% off the best available rate</strong> at two hotels in Mill Valley for our wedding weekend. Both require a two-night minimum on weekends. Rooms aren’t being held, so we recommend booking early.</p>

                <section>
                  <h3>Mill Valley Inn</h3>
                  <p>If you’d like to walk to the wedding, the inn is a short stroll from the Outdoor Art Club, right by downtown Mill Valley’s cafés and shops.</p>
                  <BookingSteps code="GUWE724" rate="Gutierrez-Weinstein Wedding" />
                  <div className="hotel-links">
                    <a href="https://millvalleyinn.com/" target="_blank" rel="noopener noreferrer">Book at Mill Valley Inn</a>
                    <a href="tel:+14153896608">(415) 389-6608</a>
                  </div>
                  <details>
                    <summary>Reservation details</summary>
                    <p>Weekend stays require at least two nights. The wedding rate is subject to availability.</p>
                    <p>The wedding rate is available for stays July 18–29, 2027.</p>
                    <p>The inn charges the first night’s stay plus tax when you book. Cancel or make changes at least 14 days before arrival to avoid a penalty. To cancel, email <a href="mailto:mvicancellations@marinhotels.com">mvicancellations@marinhotels.com</a>. Later cancellations incur the full cost of the stay, including tax.</p>
                  </details>
                </section>

                <section>
                  <h3>Acqua Hotel</h3>
                  <p>For a morning walk along the bay, we’d suggest Acqua. It’s a short drive from the Outdoor Art Club, with free parking, a hot breakfast and bikes to borrow.</p>
                  <BookingSteps code="KGLW724" rate="Gutierrez-Weinstein" hasReservationsMenu />
                  <div className="hotel-links">
                    <a href="https://acquahotel.com/" target="_blank" rel="noopener noreferrer">Book at Acqua Hotel</a>
                    <a href="tel:+14153889328">(415) 388-9328</a>
                  </div>
                  <details>
                    <summary>Reservation details</summary>
                    <p>Weekend stays require at least two nights. The wedding rate is subject to availability.</p>
                    <p>The wedding rate is available for our wedding weekend and the six days on either side. There’s no booking deadline.</p>
                  </details>
                </section>
              </div>
            )}

            {activeTab === 'Registry' && (
              <div className="tab-pane">
                <h2 className="section-title">{activeTab}</h2>
                <p className="text-center">Details coming soon...</p>
              </div>
            )}

            {SHOW_RSVP && activeTab === 'RSVP' && (
              <div className="tab-pane rsvp-pane">
                <RsvpForm guests={guests} isLoadingGuests={isLoadingGuests} SCRIPT_URL={SCRIPT_URL} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
