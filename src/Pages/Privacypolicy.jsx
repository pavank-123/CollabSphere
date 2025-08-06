
import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-blue-600">Privacy Policy</h1>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
        <p>
          At CollabSphere, we value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you use our platform.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">2. Information We Collect</h2>
        <p>
          We may collect the following types of information:
          <ul className="list-disc list-inside mt-2 ml-4">
            <li>Personal Information (e.g., name, email, profile images)</li>
            <li>Account Details (e.g., role, campaigns, preferences)</li>
            <li>Usage Data (e.g., IP address, browser type, pages visited)</li>
            <li>Uploaded media and social media links</li>
          </ul>
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">3. How We Use the Information</h2>
        <p>
          We use your information to:
          <ul className="list-disc list-inside mt-2 ml-4">
            <li>Provide and improve our services</li>
            <li>Enable features like campaigns, messaging, and discovery</li>
            <li>Analyze usage to improve the platform</li>
            <li>Send notifications or service updates</li>
          </ul>
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">4. Data Sharing & Disclosure</h2>
        <p>
          We do not sell or trade your personal data. Your information may be shared only:
          <ul className="list-disc list-inside mt-2 ml-4">
            <li>With your consent</li>
            <li>To comply with legal obligations</li>
            <li>With trusted third-party services (e.g., analytics, cloud hosting)</li>
          </ul>
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">5. Security</h2>
        <p>
          We implement security measures to protect your data from unauthorized access, misuse, or disclosure. However, no system is 100% secure.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">6. Your Rights</h2>
        <p>
          You have the right to:
          <ul className="list-disc list-inside mt-2 ml-4">
            <li>Access, update, or delete your personal data</li>
            <li>Request data export or correction</li>
            <li>Withdraw consent for certain data uses</li>
          </ul>
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">7. Cookies</h2>
        <p>
          We use cookies to enhance your experience. You can choose to disable cookies through your browser settings, but this may affect some functionality.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">8. Policy Updates</h2>
        <p>
          We may update this policy from time to time. All changes will be posted here, and your continued use of the platform constitutes acceptance of those changes.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">9. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, you can contact us at:
          <br />
          <span className="font-medium text-blue-600">support@collabsphere.com</span>
        </p>
      </section>

      <p className="text-sm text-gray-500 mt-10 text-center">Last updated: July 29, 2025</p>
    </div>
  );
};

export default PrivacyPolicy;
