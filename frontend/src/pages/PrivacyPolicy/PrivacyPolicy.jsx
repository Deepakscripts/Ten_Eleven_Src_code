import React from "react";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <div className="privacy-container">
      <div className="privacy-content">
        <h1>Privacy Policy</h1>

        <p>
          At <b>Matki Chai Wala</b>, your privacy is a priority. Only minimal
          information is collected to process orders, enhance your experience,
          and communicate essential updates.
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li>Contact details (name, phone number, email) you provide.</li>
          <li>Order details and delivery address.</li>
          <li>Basic usage analytics for site reliability.</li>
        </ul>

        <h2>How we use your information</h2>
        <ul>
          <li>Confirm orders, process payments, deliver support.</li>
          <li>Improve menu discovery and site performance.</li>
          <li>Send notifications about order status.</li>
        </ul>

        <h2>Payments</h2>
        <p>
          Card and UPI details are managed by secure payment partners. Full card
          data is not stored on our servers.
        </p>

        <h2>Sharing</h2>
        <p>
          Your data is never sold. Limited details may be shared with service
          partners strictly for processing and delivery.
        </p>

        <h2>Your choices</h2>
        <p>
          You may request correction or deletion of your data at any time by
          emailing or contacting Matki Chai Wala. Requests are verified before
          action.
        </p>

        <h2>Updates</h2>
        <p>
          The policy may be adjusted for service improvements or legal changes.
          Material changes will be posted prominently.
        </p>

        <p className="policy-footer-note">
          Questions? Reach us at <b>+91-9669481119</b> or{" "}
          <b>matkichaiwala@gmail.com</b>.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
