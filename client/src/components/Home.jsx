import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="hero">
        <p>YOUR HEALTH, OUR PRIORITY</p>
        <h1>Find the right doctor.<br /><span>Book with confidence.</span></h1>
        <p className="muted">
          Quality healthcare is just a few clicks away. Discover trusted specialists
          and schedule your clinic visit with ease.
        </p>
        <div className="row" style={{justifyContent:"flex-start"}}>
          <Link className="button" to="/doctors">Find a Doctor <span aria-hidden="true">→</span></Link>
          <Link className="button secondary" to="/clinics">Explore Clinics</Link>
        </div>
      </section>
      <section style={{paddingTop:48}}>
        <div className="section-heading">
          <p className="eyebrow">SIMPLE. FAST. CARING.</p>
          <h1>Healthcare made easier</h1>
          <p className="muted">Everything you need to manage your clinic visits in one place.</p>
        </div>
        <div className="cards">
          <article className="card"><div className="avatar">✚</div><h3>Find Specialists</h3><p>Browse doctors and choose the specialist that suits your needs.</p><Link to="/doctors">Browse doctors →</Link></article>
          <article className="card"><div className="avatar">▦</div><h3>Book Appointments</h3><p>Choose a convenient date and time for your next visit.</p><Link to="/doctors">Book a visit →</Link></article>
          <article className="card"><div className="avatar">♡</div><h3>Manage Your Care</h3><p>View, update, and keep track of your upcoming appointments.</p><Link to="/appointments">My appointments →</Link></article>
        </div>
      </section>
    </>
  );
}
