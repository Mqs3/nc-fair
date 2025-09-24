import React, { useEffect } from "react";
import './App.css'

function App() {
  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleAnchorClick = (e) => {
      e.preventDefault();
      const target = document.querySelector(e.target.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    };

    // FAQ toggle
    const handleFaqClick = (question) => {
      const faqItem = question.parentElement;
      faqItem.classList.toggle('active');
    };

    // Add event listeners
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', handleAnchorClick);
    });

    document.querySelectorAll('.faq-question').forEach(question => {
      question.addEventListener('click', () => handleFaqClick(question));
    });

    // Cleanup event listeners
    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', handleAnchorClick);
      });
      document.querySelectorAll('.faq-question').forEach(question => {
        question.removeEventListener('click', () => handleFaqClick(question));
      });
    };
  }, []);

  return (
    <div className="nc-state-fair">
      {/* Header */}
      <header>
        <div className="container">
          <div className="header-content">
            <div className="logo">NC State Fair 2025</div>
            <div className="header-cta">
              <br /><br />
              <a href="#how-it-works" className="btn">Get it for $25 now</a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="discount-badge">37% OFF</div>
            <h1>NC State Fair 2025: Wristband for $25 (37% OFF)</h1>
            <p className="subheadline">All-day rides. Valid for 1 day. From $40 down to $25.</p>
            <div>
              <span className="original-price">$40</span>
              <span className="price-highlight">$25</span>
            </div>
            <div className="hero-cta">
              <a href="#how-it-works" className="btn btn-hero">Get it for $25 now</a>
            </div>
            <div className="trust-elements">
              <div className="trust-element">
                <span className="trust-icon">✓</span> Secure payment
              </div>
              <div className="trust-element">
                <span className="trust-icon">✓</span> On-site assistance
              </div>
              <div className="trust-element">
                <span className="trust-icon">✓</span> Buy from credentialed staff
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="benefits">
          <div className="container">
            <div className="section-title">
              <h2>Why Get Your Unlimited Ride Wristband?</h2>
              <p>Maximize your fun at the NC State Fair 2025 with these amazing benefits</p>
            </div>
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">🎢</div>
                <h3>All-Day Access</h3>
                <p>Enjoy unlimited rides all day long with no restrictions. From thrilling roller coasters to family-friendly attractions, experience everything the fair has to offer.</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">💰</div>
                <h3>Real Savings</h3>
                <p>Save 37% compared to the regular price of $40. That's $15 in savings that you can spend on delicious fair food, games, or souvenirs.</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">⚡</div>
                <h3>Quick On-Site Activation</h3>
                <p>No waiting in long ticket lines. Simply purchase from a credentialed staff member, get your wristband activated, and start enjoying the rides immediately.</p>
              </div>
            </div>
            <div className="safety-notice">
              <p>🔒 There is always an attendant next to the credit machine.</p>
              <p>👮 Only purchase tickets from a credentialed staff member.</p>
            </div>
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <a href="#how-it-works" className="btn">Get it for $25 now</a>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="how-it-works" id="how-it-works">
          <div className="container">
            <div className="section-title">
              <h2>How It Works</h2>
              <p>Getting your unlimited ride wristband is quick and easy</p>
            </div>
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Buy from a Credentialed Staff Member</h3>
                  <p>Visit any official ticket booth at the NC State Fair and look for staff members with official credentials. They'll help you purchase your wristband safely and securely.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Pick Up &amp; Activate</h3>
                  <p>After purchasing, you'll receive your wristband immediately. Our staff will activate it right there, ensuring it's ready to use for the entire day.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Enjoy Your Day</h3>
                  <p>With your activated wristband, head straight to any ride and enjoy unlimited access for the rest of the day. No need to worry about individual ride tickets!</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Staff Section */}
        <section className="staff-section">
          <div className="container">
            <div className="section-title">
              <h2>Our Credentialed Staff Members</h2>
              <p>Look for our friendly staff members when purchasing your wristband</p>
            </div>
            <div className="staff-grid">
              <div className="staff-member">
                <div className="staff-name">Monteiro Luiz</div>
                <div className="staff-title"><br /></div>
              </div>
              <div className="staff-member">
                <div className="staff-name">Ejay Belk</div>
                <div className="staff-title"></div>
              </div>
              <div className="staff-member">
                <div className="staff-name">Chloe Isalavco</div>
                <div className="staff-title"></div>
              </div>
              <div className="staff-member">
                <div className="staff-name">Russel Lapham</div>
                <div className="staff-title"></div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq">
          <div className="container">
            <div className="section-title">
              <h2>Frequently Asked Questions</h2>
              <p>Everything you need to know about the unlimited ride wristband</p>
            </div>
            <div className="faq-items">
              <div className="faq-item">
                <div className="faq-question">How long is the wristband valid for?</div>
                <div className="faq-answer">The wristband is valid for one calendar day only. It expires at the end of the day it was activated, regardless of what time you purchased it.</div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Are refunds available if I don't use the wristband?</div>
                <div className="faq-answer">Refunds are only available on the day of purchase and before the wristband has been activated. Once activated, no refunds can be issued.</div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Where can I activate my wristband?</div>
                <div className="faq-answer">Wristbands are activated at the time of purchase by our credentialed staff members. No additional activation is required.</div>
              </div>
              <div className="faq-item">
                <div className="faq-question">Does the wristband work for all rides at the fair?</div>
                <div className="faq-answer">The wristband provides unlimited access to all standard rides at the NC State Fair. Some premium attractions or special experiences may require separate tickets.</div>
              </div>
              <div className="faq-item">
                <div className="faq-question">What if I need assistance during your visit?</div>
                <div className="faq-answer">Our staff members are available throughout the fairgrounds to assist you. Look for information booths or staff with official credentials for any help you need.</div>
              </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <a href="#how-it-works" className="btn">Get it for $25 now</a>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section" id="cta">
          <div className="container">
            <h2>Ready for Unlimited Fun at NC State Fair 2025?</h2>
            <p>Don't miss out on this special offer - save 37% on your unlimited ride wristband!</p>
            <a href="#how-it-works" className="btn">Get it for $25 now</a>
            <a href="#how-it-works" className="btn btn-secondary">Talk to a credentialed staff member</a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div>
              <div className="footer-logo">NC State Fair 2025</div>
              <div className="footer-address">4285 Trinity Road, Raleigh, NC 27607, United States&nbsp;</div>
              <div>Contact us: +1 (919) 627-0738</div>
              <p><br /></p>
            </div>
            <div className="footer-links">
              <a href="#"><br /></a>
              <a href="#"><br /></a>
              <a href="#"><br /></a>
              <a href="#"><br /></a>
              <a href="#"><br /></a>
            </div>
          </div>
          <div className="copyright">
            © 2025 NC State Fair. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App
