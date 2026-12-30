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

export default function Travel() {
  return (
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
  );
}
