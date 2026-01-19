import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-surface-primary py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-text-primary mb-8 text-center">
          Privacy Policy
        </h1>

        <div className="prose prose-blue max-w-none text-text-secondary space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              1. Introduction
            </h2>
            <p>
              Welcome to the Education Website Template. Your privacy is
              critically important to us. This Privacy Policy document contains
              types of information that is collected and recorded by Education
              Website Template and how we use it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              2. Information We Collect
            </h2>
            <p>
              The personal information that you are asked to provide, and the
              reasons why you are asked to provide it, will be made clear to you
              at the point we ask you to provide your personal information.
            </p>
            <p>
              If you contact us directly, we may receive additional information
              about you such as your name, email address, phone number, the
              contents of the message and/or attachments you may send us, and
              any other information you may choose to provide.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              3. How We Use Your Information
            </h2>
            <p>
              We use the information we collect in various ways, including to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide, operate, and maintain our website</li>
              <li>Improve, personalize, and expand our website</li>
              <li>Understand and analyze how you use our website</li>
              <li>
                Develop new products, services, features, and functionality
              </li>
              <li>
                Communicate with you, either directly or through one of our
                partners
              </li>
              <li>Send you emails</li>
              <li>Find and prevent fraud</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              4. Log Files
            </h2>
            <p>
              Education Website Template follows a standard procedure of using
              log files. These files log visitors when they visit websites. All
              hosting companies do this and a part of hosting services&apos;
              analytics. The information collected by log files include internet
              protocol (IP) addresses, browser type, Internet Service Provider
              (ISP), date and time stamp, referring/exit pages, and possibly the
              number of clicks. These are not linked to any information that is
              personally identifiable.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              5. Cookies and Web Beacons
            </h2>
            <p>
              Like any other website, Education Website Template uses
              &apos;cookies&apos;. These cookies are used to store information
              including visitors&apos; preferences, and the pages on the website
              that the visitor accessed or visited. The information is used to
              optimize the users&apos; experience by customizing our web page
              content based on visitors&apos; browser type and/or other
              information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              6. Third Party Privacy Policies
            </h2>
            <p>
              Education Website Template&apos;s Privacy Policy does not apply to
              other advertisers or websites. Thus, we are advising you to
              consult the respective Privacy Policies of these third-party ad
              servers for more detailed information. It may include their
              practices and instructions about how to opt-out of certain
              options.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              7. GDPR Data Protection Rights
            </h2>
            <p>
              We would like to make sure you are fully aware of all of your data
              protection rights. Every user is entitled to the following:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                The right to access – You have the right to request copies of
                your personal data.
              </li>
              <li>
                The right to rectification – You have the right to request that
                we correct any information you believe is inaccurate.
              </li>
              <li>
                The right to erasure – You have the right to request that we
                erase your personal data, under certain conditions.
              </li>
              <li>
                The right to restrict processing – You have the right to request
                that we restrict the processing of your personal data, under
                certain conditions.
              </li>
              <li>
                The right to object to processing – You have the right to object
                to our processing of your personal data, under certain
                conditions.
              </li>
              <li>
                The right to data portability – You have the right to request
                that we transfer the data that we have collected to another
                organization, or directly to you, under certain conditions.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              8. Children&apos;s Information
            </h2>
            <p>
              Another part of our priority is adding protection for children
              while using the internet. We encourage parents and guardians to
              observe, participate in, and/or monitor and guide their online
              activity.
            </p>
            <p>
              Education Website Template does not knowingly collect any Personal
              Identifiable Information from children under the age of 13. If you
              think that your child provided this kind of information on our
              website, we strongly encourage you to contact us immediately and
              we will do our best efforts to promptly remove such information
              from our records.
            </p>
          </section>

          <section className="pt-8 border-t border-border-primary">
            <p className="text-sm italic">Last Updated: January 18, 2026</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
