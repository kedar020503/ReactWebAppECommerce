import { Link } from 'react-router-dom';
import './LandingPage.css';

export function LandingPage() {
  return (
    <section className="landing">
      <div className="hero">
        <h1>TechBazaar</h1>
        <p>Your marketplace for premium computer hardware and accessories.</p>
        <div className="cta-group">
          <Link to="/shop" className="cta">Shop Now</Link>
          <Link to="/vendor/login" className="cta secondary">Become a Vendor</Link>
        </div>
      </div>
      <div className="features">
        <div>
          <h3>For Vendors</h3>
          <p>Manage catalogue, upload images, track sales insights, and reach thousands of customers.</p>
        </div>
        <div>
          <h3>For Customers</h3>
          <p>Browse curated hardware, save favourites to your cart, and checkout with ease.</p>
        </div>
        <div>
          <h3>For Admins</h3>
          <p>Monitor vendors, moderate listings, and keep the marketplace safe.</p>
        </div>
      </div>
    </section>
  );
}

