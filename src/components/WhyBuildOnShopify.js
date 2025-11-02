import React from 'react';

const WhyBuildOnShopify = () => {
  return (
    <section className="pt-9 pb-24 lg:py-24 bg-dark-bg text-gray-300 animate-fade-in">
      <div className="section-padding">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-8 text-white text-center tracking-tight">
          Why We Build on Shopify?
        </h2>
        <div className="container max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-dark-accent rounded-lg shadow-lg border border-dark-bg text-white pt-8">
          <p className="text-lg md:text-xl mb-8 text-center leading-relaxed max-w-3xl mx-auto text-white">
            At ShopFlex Studios, we exclusively build on Shopify — the world’s most trusted eCommerce platform powering over 1.7 million businesses globally.<br />
            If you want a store that’s fast, reliable, and ready to grow — Shopify is the answer.
          </p>
          <ul className="list-disc list-inside space-y-6 md:space-y-7 mb-10 text-gray-200 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            <li>Optimized for performance — lightning-fast loading and smooth experience across all screen sizes</li>
            <li>Enterprise-grade security — encrypted checkout, secure payment gateways, and platform stability</li>
            <li>Built-in tools for growth — advanced SEO, analytics integration, and performance tracking</li>
            <li>Custom features that convert — reviews, live chat, discount systems, upsells, and more</li>
            <li>Scalable for the future — ready to grow with your brand, whether you're launching or expanding</li>
            <li>Reliable infrastructure — zero maintenance hassle, no server issues, no downtime worries</li>
            <li>Trusted by global brands — from startups to million-dollar stores, Shopify powers serious eCommerce growth</li>
          </ul>
          <blockquote className="italic text-gray-200 text-center mb-10 max-w-3xl mx-auto border-l-4 border-dark-bg pl-4">
            “We don’t just design websites — we build complete Shopify solutions that help your brand grow, convert, and scale.”
          </blockquote>
        </div>
        <p className="text-center mt-10 mb-10 max-w-3xl mx-auto text-xl text-white">
          Want to know if Shopify is right for your brand?
        </p>
        <div className="text-center mb-10">
          <a
            href="/contact"
            className="inline-block bg-white text-black font-semibold px-6 py-3 rounded-full hover:bg-gray-200 transition-colors duration-300 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Contact us ➜
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyBuildOnShopify;
