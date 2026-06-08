import { useState } from "react";
import "./App.css";

function App() {
  const [selectedService, setSelectedService] = useState("Laptop Repair");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  const prices = {
    "Laptop Repair": "$60+",
    "Phone Screen Repair": "$95+",
    "Battery Replacement": "$70+",
    "Virus Removal": "$50+",
    "Data Recovery": "$85+",
    "Software Installation": "$40+",
  };

  function handleBookingSubmit(e) {
    e.preventDefault();
    setConfirmed(true);
  }

  function handleContactSubmit(e) {
    e.preventDefault();
    setContactSent(true);
  }

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark custom-navbar fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">
            Gunin Tech Repair
          </a>

          <div className="navbar-nav ms-auto">
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#pricing">Pricing</a>
            <a className="nav-link" href="#booking">Book</a>
            <a className="nav-link" href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header id="home" className="hero-section">
        <div className="container text-center">
          <h1>Fast & Reliable Tech Repairs</h1>
          <p>
            Laptop repair, phone screen repair, battery replacement, virus removal,
            data recovery, and software help.
          </p>
          <a href="#booking" className="btn btn-main btn-lg">
            Book a Repair
          </a>
        </div>
      </header>

      <section className="container section-padding" id="services">
        <h2 className="section-title">Services</h2>
        <p className="section-intro">
          Gunin Tech Repair helps students and professionals get their devices fixed quickly.
        </p>

        <div className="row g-4">
          {Object.keys(prices).map((service) => (
            <div className="col-md-6 col-lg-4" key={service}>
              <div className="service-card">
                <h5>{service}</h5>
                <p>
                  Simple repair support with clear pricing, appointment booking,
                  and quick communication.
                </p>
                <button
                  className="btn btn-outline-main"
                  onClick={() => {
                    setSelectedService(service);
                    document.getElementById("booking").scrollIntoView();
                  }}
                >
                  Choose Service
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pricing-section section-padding" id="pricing">
        <div className="container">
          <h2 className="section-title">Repair Pricing</h2>
          <p className="section-intro">
            Prices are starting estimates. Final pricing depends on the issue and parts needed.
          </p>

          <div className="pricing-box">
            {Object.entries(prices).map(([service, price]) => (
              <div className="price-row" key={service}>
                <span>{service}</span>
                <strong>{price}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section-padding" id="booking">
        <h2 className="section-title">Book an Appointment</h2>
        <p className="section-intro">
          Select a repair service, choose a date and time, and confirm your appointment.
        </p>

        <form className="form-card" onSubmit={handleBookingSubmit}>
          <label>Name</label>
          <input className="form-control" type="text" placeholder="Enter your name" required />

          <label>Email</label>
          <input className="form-control" type="email" placeholder="Enter your email" required />

          <label>Repair Service</label>
          <select
            className="form-select"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
          >
            {Object.keys(prices).map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>

          <div className="row">
            <div className="col-md-6">
              <label>Date</label>
              <input
                className="form-control"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label>Time</label>
              <select
                className="form-select"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                required
              >
                <option value="">Choose a time</option>
                <option>10:00 AM</option>
                <option>12:00 PM</option>
                <option>2:00 PM</option>
                <option>4:00 PM</option>
              </select>
            </div>
          </div>

          <button className="btn btn-main mt-3" type="submit">
            Confirm Appointment
          </button>
        </form>

        {confirmed && (
          <div className="confirmation-box">
            Appointment confirmed for <strong>{selectedService}</strong>
            {selectedDate && selectedTime && (
              <>
                {" "}on <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>.
              </>
            )}
          </div>
        )}
      </section>

      <section className="contact-section section-padding" id="contact">
        <div className="container">
          <h2 className="section-title">Contact Us</h2>
          <p className="section-intro">
            Have a question about pricing or repairs? Send a quick message.
          </p>

          <form className="form-card" onSubmit={handleContactSubmit}>
            <label>Name</label>
            <input className="form-control" type="text" placeholder="Enter your name" required />

            <label>Message</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Example: How much would a cracked phone screen repair cost?"
              required
            ></textarea>

            <button className="btn btn-main mt-3" type="submit">
              Send Message
            </button>
          </form>

          {contactSent && (
            <div className="confirmation-box">
              Message sent. Gunin Tech Repair will contact you soon.
            </div>
          )}
        </div>
      </section>

      <footer>
  <p className="mb-1">© 2026 Gunin Walia | SEG3125 Portfolio</p>
  <p className="mb-1">Computer Science Student | University of Ottawa</p>
  <p className="mb-0">
    gunin17.walia@gmail.com | github.com/Gunin-17w | linkedin.com/in/gwa6
  </p>
</footer>
    </div>
  );
}

export default App;