
import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-blue-600">
        Terms & Conditions
      </h1>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">1. Acceptance of Terms</h2>
        <p>
          By accessing or using CollabSphere, you agree to be bound by these Terms & Conditions. If you do not agree,
          please do not use our services.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">2. Eligibility</h2>
        <p>
          You must be at least 18 years old to create an account and use CollabSphere. You are responsible for ensuring
          that your use of the platform complies with local laws and regulations.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">3. Account Responsibility</h2>
        <p>
          You are responsible for maintaining the confidentiality of your account and password. You agree to notify us
          immediately of any unauthorized access or use of your account.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">4. Content Ownership</h2>
        <p>
          You retain ownership of the content you upload. However, by posting on CollabSphere, you grant us a limited,
          non-exclusive license to use, display, and promote that content within the platform.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">5. Prohibited Activities</h2>
        <ul className="list-disc list-inside text-sm text-gray-700 mt-2 ml-2">
          <li>Impersonation of other users or brands</li>
          <li>Spamming, misleading, or abusive behavior</li>
          <li>Posting illegal, offensive, or copyrighted content</li>
          <li>Using bots or scripts to manipulate activity</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">6. Termination</h2>
        <p>
          We reserve the right to suspend or terminate your access to CollabSphere at any time for violating these terms
          or for any reason we deem necessary to protect the integrity of the platform.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">7. Limitation of Liability</h2>
        <p>
          CollabSphere is provided "as-is" without warranties of any kind. We are not liable for any direct or indirect
          damages resulting from the use of our platform.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">8. Modifications</h2>
        <p>
          We may revise these Terms & Conditions at any time. Continued use of the platform after changes implies your
          acceptance of the updated terms.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">9. Governing Law</h2>
        <p>
          These Terms shall be governed by the laws of India. Any disputes will be handled in courts located in
          Hyderabad, India.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">10. Contact Us</h2>
        <p>
          If you have any questions regarding these Terms, please contact us at:{' '}
          <span className="text-blue-600 font-medium">support@collabsphere.com</span>
        </p>
      </section>

      <p className="text-sm text-gray-500 mt-10 text-center">Last updated: July 30, 2025</p>
    </div>
  );
};

export default TermsAndConditions;
