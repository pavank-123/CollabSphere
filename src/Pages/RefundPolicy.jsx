
import React from 'react';

const RefundPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-blue-600">Refund Policy</h1>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
        <p>
          At CollabSphere, we strive to ensure satisfaction for both brands and influencers. Our refund policy outlines the conditions under which users may be eligible for a refund.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">2. Eligibility for Refund</h2>
        <p>
          Refunds may be requested under the following circumstances:
          <ul className="list-disc list-inside mt-2 ml-4">
            <li>Technical issues that prevent campaign execution</li>
            <li>Cancellation of campaign by the brand before influencer engagement</li>
            <li>Service not delivered as described or agreed</li>
          </ul>
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">3. Non-refundable Situations</h2>
        <p>
          Refunds will not be issued in the following cases:
          <ul className="list-disc list-inside mt-2 ml-4">
            <li>Change of mind after payment</li>
            <li>Delays or non-cooperation from the user’s side</li>
            <li>Violation of CollabSphere’s Terms or community guidelines</li>
          </ul>
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">4. How to Request a Refund</h2>
        <p>
          To request a refund, users must email us at{' '}
          <span className="text-blue-600 font-medium">support@collabsphere.com</span> within 7 days of the transaction, explaining the issue clearly with campaign details.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">5. Refund Processing</h2>
        <p>
          Once a refund is approved, the amount will be credited back to your original payment method within 5–10 business days. We’ll keep you updated throughout the process.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">6. Partial Refunds</h2>
        <p>
          If a campaign is partially completed or canceled mid-way, a partial refund may be issued based on deliverables fulfilled and mutual agreement.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">7. Policy Updates</h2>
        <p>
          CollabSphere reserves the right to update this Refund Policy at any time. Updates will be reflected on this page.
        </p>
      </section>

      <p className="text-sm text-gray-500 mt-10 text-center">Last updated: July 30, 2025</p>
    </div>
  );
};

export default RefundPolicy;
