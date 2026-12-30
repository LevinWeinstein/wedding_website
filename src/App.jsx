import { paths } from './paths';
import { useState, useEffect } from 'react';
import { SCRIPT_URL, SHOW_RSVP } from './config';
import Home from './pages/Home';
import OurStory from './pages/OurStory';
import Photos from './pages/Photos';
import Travel from './pages/Travel';
import Registry from './pages/Registry';
import Rsvp from './pages/Rsvp';

const routes = [
  { href: paths.home, label: 'Home', Page: Home },
  { href: paths.story, label: 'Our Story', Page: OurStory },
  { href: paths.photos, label: 'Photos', Page: Photos },
  { href: paths.travel, label: 'Travel', Page: Travel },
  { href: paths.registry, label: 'Registry', Page: Registry },
];
if (SHOW_RSVP) routes.push({ href: paths.rsvp, label: 'RSVP', Page: Rsvp });

function currentRoute() {
  const { pathname, hash } = window.location;
  const path = hash.startsWith('#/') ? hash.slice(1) : pathname;
  const href = path.endsWith('/') ? path : path + '/';
  return routes.find(route => route.href === href) ?? routes[0];
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  const { Page, label } = route;
  const [timeLeft, setTimeLeft] = useState({ days: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function onRouteChange() {
      setRoute(currentRoute());
      setIsMenuOpen(false);
    }
    window.addEventListener('popstate', onRouteChange);
    return () => window.removeEventListener('popstate', onRouteChange);
  }, []);

  // Guests list state (fetched once at the top level and shared)
  const [guests, setGuests] = useState([]);
  const [isLoadingGuests, setIsLoadingGuests] = useState(true);

  useEffect(() => {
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

  const toggleMenu = () => setIsMenuOpen(open => !open);

  function navigate(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;

    const href = event.currentTarget.getAttribute('href');
    event.preventDefault();
    if (window.location.pathname !== href || window.location.hash) {
      window.history.pushState(null, '', href);
    }
    setRoute(currentRoute());
    setIsMenuOpen(false);
  }

  function navigationLinks(className) {
    return routes.map(item => (
      <a
        key={item.href}
        href={item.href}
        className={className + (route === item ? ' active' : '')}
        aria-current={route === item ? 'page' : undefined}
        onClick={navigate}
      >
        {item.label}
      </a>
    ));
  }

  return (
    <div className="app-container">
      {isMenuOpen && (
        <div className="mobile-menu-overlay">
          <button className="close-menu" onClick={toggleMenu}>&times;</button>
          <div className="mobile-menu-links">
            {navigationLinks('mobile-nav-link')}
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
                {label === 'Home' ? 'K&L' : label}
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
            {navigationLinks('nav-link')}
          </nav>

          <div className="tab-content">
            <Page navigate={navigate} guests={guests} setGuests={setGuests} isLoadingGuests={isLoadingGuests} />
          </div>
        </div>
      </div>
    </div>
  );
}
