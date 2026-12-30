import { useEffect, useRef } from 'react';
import RsvpForm from '../components/RsvpForm';
import { SCRIPT_URL } from '../config';

export default function Rsvp({ guests, isLoadingGuests }) {
  const pane = useRef(null);

  useEffect(() => {
    // Keep the form in view when guests arrive from the invitation QR code.
    pane.current.scrollIntoView({ block: 'center' });
  }, []);

  return (
    <div ref={pane} className="tab-pane rsvp-pane">
      <RsvpForm guests={guests} isLoadingGuests={isLoadingGuests} SCRIPT_URL={SCRIPT_URL} />
    </div>
  );
}
