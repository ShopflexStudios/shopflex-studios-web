import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Helmet } from 'react-helmet';

const TermsOfService = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reset any previous animations and ensure elements are visible
      gsap.set('.page-title, .terms-section, .terms-content', {
        opacity: 1,
        y: 0,
        scale: 1,
        clearProps: 'all'
      });

      // Page title animation
      gsap.fromTo('.page-title', 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
      );

      // Terms sections animation
      gsap.fromTo('.terms-section', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.2,
          delay: 0.3,
          ease: 'power2.out'
        }
      );

      // Terms content animation
      gsap.fromTo('.terms-content', 
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.1,
          delay: 0.5,
          ease: 'power2.out'
        }
      );
    }, pageRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen pt-20">
      <Helmet>
        <title>Terms of Service - ShopFlex Studios</title>
        <meta name="description" content="Welcome to ShopFlex Studios. By accessing or using our website and services, you agree to the following terms." />
        <meta property="og:title" content="Terms of Service - ShopFlex Studios" />
        <meta property="og:description" content="Welcome to ShopFlex Studios. By accessing or using our website and services, you agree to the following terms." />
        <meta property="og:image" content="%PUBLIC_URL%/logo192.png" />
        <meta property="og:url" content="https://shopflexstudios.com/terms-of-service" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Terms of Service - ShopFlex Studios" />
        <meta name="twitter:description" content="Welcome to ShopFlex Studios. By accessing or using our website and services, you agree to the following terms." />
        <meta name="twitter:image" content="%PUBLIC_URL%/logo192.png" />
      </Helmet>
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-dark-bg via-dark-secondary to-dark-bg">
        <div className="section-padding">
          <div className="container-max text-center">
            <h1 className="page-title text-5xl md:text-6xl font-bold mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Welcome to ShopFlex Studios. By accessing or using our website and services, you agree to the following terms.
            </p>
          </div>
        </div>
      </section>

      {/* Terms of Service Content */}
      <section className="py-20">
        <div className="section-padding">
          <div className="container-max max-w-4xl mx-auto">
            <div className="terms-section bg-dark-secondary rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-white mb-8">1. Our Services</h2>
              <div className="terms-content text-gray-300 mb-8">
                <p>We provide Shopify website design, development, and optimization services. All projects are discussed individually, and pricing varies by scope.</p>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">2. Client Responsibility</h2>
              <div className="terms-content text-gray-300 mb-8">
                <p className="mb-4">You agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate and timely information for your project</li>
                  <li>Review and approve work within reasonable timeframes</li>
                  <li>Respect agreed-upon payment terms and milestones</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">3. Intellectual Property</h2>
              <div className="terms-content text-gray-300 mb-8">
                <p className="mb-4">Unless otherwise agreed:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All custom designs and code developed by ShopFlex Studios remain our intellectual property until full payment is received</li>
                  <li>After final payment, ownership of the delivered website is transferred to the client</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">4. Refunds & Revisions</h2>
              <div className="terms-content text-gray-300 mb-8">
                <p>We do not offer refunds after a project has started. Reasonable revisions are included based on the project agreement. Major changes may incur additional fees.</p>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">5. Limitation of Liability</h2>
              <div className="terms-content text-gray-300 mb-8">
                <p className="mb-4">We are not responsible for:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Client-side modifications that break the website</li>
                  <li>Downtime caused by third-party platforms (e.g., Shopify, hosting providers)</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">6. Termination</h2>
              <div className="terms-content text-gray-300">
                <p>We reserve the right to refuse service or terminate a project if communication breaks down, deadlines are not respected, or terms are violated.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
