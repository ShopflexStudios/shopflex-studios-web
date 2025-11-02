import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { Helmet } from 'react-helmet';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import WhyBuildOnShopify from '../components/WhyBuildOnShopify';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const location = useLocation();

const projects = [
  {
    id: 1,
    name: 'Aurelin',
    website: 'aurelineg.com',
    industry: 'Jewelry & Accessories',
    thumbnail: '/images/aurelin-thumb.jpg',
    overview: 'Aurelin is a stainless steel jewelry brand offering modern, affordable, and durable accessories designed for everyday wear. The Shopify store was built to highlight Aurelin\'s elegant collections, with a balance of lifestyle visuals and clear product showcases.',
    highlights: [
      'Fully optimized Shopify dashboard for product, inventory, and discount handling',
      'SEO optimization (clean URLs, meta content, image alt text, and headings)',
      'Google Analytics and Meta Pixel integration',
      'Fast, mobile-first design for a seamless shopping experience',
      'Real-time live chat support via the Shopify mobile app',
      'Product reviews app integrated to build trust and engagement',
      'Organized collections and bundles for better product discovery',
      'Structured for future scaling and upselling opportunities',
      'Custom-coded page that allows customers to upload product images and details for personalized customization requests'
    ],
    color: 'from-yellow-500 to-amber-500'
  },
  {
    id: 2,
    name: 'Second Chance',
    website: 'secondchanceg.com',
    industry: 'Women\'s Fashion',
    thumbnail: '/images/secondchance.jpg',
    overview: 'Second Chance is a women’s fashion brand featuring stylish jackets, hoodies, and everyday wear. The Shopify website was designed with a bold, confident, and modern aesthetic to reflect the brand’s streetwear attitude.',
    highlights: [
      'Fully optimized Shopify dashboard for product, inventory, and discount handling',
      'Custom homepage layout featuring lifestyle photography and hero banners',
      'SEO optimization (clean URLs, structured meta data, alt text)',
      'Integrated Google Analytics and Meta Pixel for ad tracking and insights',
      'Mobile-first design optimized for quick product discovery and checkout',
      'Real-time live chat support via the Shopify mobile app',
      'Product reviews app integrated to boost trust and engagement',
      'Organized collections by type and color for better browsing',
      'Future-ready structure for adding upselling and loyalty programs'
    ],
    color: 'from-gray-500 to-zinc-500'
  },
  {
    id: 3,
    name: 'Q-San Luxury',
    website: 'qsanluxury.com',
    industry: 'Wellness & Home Fragrance',
    thumbnail: '/images/Q-San-logo.png',
    overview: 'Q-San Luxury offers premium wellness essentials including massage tools, soya candles, massage oils, and air diffusers. The Shopify store was built to deliver a relaxing, spa-like shopping experience that reflects the brand’s elegant and calming identity.',
    highlights: [
      'Fully optimized Shopify dashboard for product, inventory, and discount handling',
      'Elegant, minimalistic layout inspired by spa and self-care aesthetics',
      'SEO optimization (clean URLs, meta descriptions, and product keyword strategy)',
      'Google Analytics and Meta Pixel integrated for marketing performance tracking',
      'Fast, mobile-first design ensuring smooth navigation and checkout',
      'Product reviews and testimonials integrated for trust-building',
      'Custom “How to Use” page featuring step-by-step video tutorials for each product',
      'Custom collection pages for candles, diffusers, and wellness tools',
      'Newsletter setup for customer retention and remarketing opportunities'
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 4,
    name: 'Elena Cosmetics',
    website: 'elenacosmeticseg.com',
    industry: 'Beauty & Personal Care',
    thumbnail: '/images/elena-thumb.jpg',
    overview: 'An Egyptian beauty brand offering body lotions, lip glosses, and highlighters. Designed with a clean and elegant layout to reflect the brand\'s identity and ensure smooth mobile shopping.',
    highlights: [
      'Fully optimized Shopify dashboard for product, inventory, and discount handling',
      'Bilingual support (Arabic & English)',
      'SEO optimization (URLs, meta tags, image alt text, and structured headings)',
      'Google Analytics and Meta Pixel integration',
      'Fast, mobile-first design for seamless shopping on all devices',
      'Real-time live chat support via the Shopify mobile app',
      'Product reviews app integrated to boost trust and engagement',
      'Performance-ready layout with future scalability in mind'
    ],
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 5,
    name: 'Adaan',
    website: 'adaaneg.com',
    industry: 'Women\'s Fashion',
    thumbnail: '/images/adaan-thumb.jpg',
    overview: 'A local fashion brand for elegant women\'s wear: bodysuits, sets, basics, and more. The site reflects a feminine yet confident identity, built for engagement and conversions.',
    highlights: [
      'Fully optimized Shopify dashboard for product, inventory, and discount handling',
      'Organized collections and filters to enhance product discovery',
      'SEO optimization (keyword-based product titles, clean URLs, meta descriptions)',
      'Responsive design for fast performance on all screen sizes',
      'Integrated Google Analytics and Meta Pixel for marketing insights',
      'Real-time live chat support via the Shopify mobile app',
      'Ready for future integrations like upselling and loyalty apps'
    ],
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 6,
    name: 'Pura',
    website: 'puraeg.com',
    industry: 'Women\'s Fashion',
    thumbnail: '/images/pura-thumb.jpg',
    overview: 'Pura offers minimalist and calm clothing styles for modern women. The Shopify website is clean and product-focused.',
    highlights: [
      'Fully optimized Shopify dashboard for product, inventory, and discount handling',
      'Lightweight, mobile-first layout focused on clean UX',
      'SEO-ready structure (page titles, alt text, headings)',
      'Google Analytics and Meta Pixel configured for traffic analysis',
      'Smooth responsive design built for speed and clarity',
      'Foundation ready for future features like live chat or newsletter signup'
    ],
    color: 'from-green-500 to-teal-500'
  },
  {
    id: 7,
    name: 'Toji',
    website: 'tojieg.com',
    industry: 'Streetwear Fashion',
    thumbnail: '/images/toji-thumb.jpg',
    overview: 'Bold Egyptian streetwear brand selling oversized tees, sweatpants, and urbanwear. The website uses raw visuals, bold typography, and a modern layout.',
    highlights: [
      'Fully optimized Shopify dashboard for product, inventory, and discount handling',
      'Custom layout designed specifically for oversized streetwear products',
      'Product-first homepage with bold visuals and impactful typography',
      'SEO optimization (clean URLs, meta content, image tags)',
      'Mobile-first performance with intuitive browsing',
      'Google Analytics and Meta Pixel integration',
      'Real-time live chat support via the Shopify mobile app',
      'Product reviews app integrated for social proof and credibility',
      'Structured to support future upselling and personalization tools'
    ],
    color: 'from-orange-500 to-red-500'
  }

];

  useEffect(() => {
    // Reset all elements to visible state first
    gsap.set(['.page-title', '.portfolio-card', '.gsap-fade-in'], {
      opacity: 1,
      y: 0,
      clearProps: 'all'
    });

    // Page title animation
    gsap.fromTo('.page-title', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
    );

    // Project cards animation
    gsap.fromTo('.portfolio-card', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        delay: 0.3,
        ease: 'power2.out'
      }
    );

    // Fade in animations
    gsap.fromTo('.gsap-fade-in', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        delay: 0.5,
        ease: 'power2.out'
      }
    );
  }, [location]);

  const openModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  // Project Card Component
  const ProjectCard = ({ project, isMobile = false }) => (
    <div className={`bg-dark-secondary rounded-2xl overflow-hidden card-hover group flex flex-col relative ${isMobile ? 'h-full' : ''}`} style={!isMobile ? { height: '600px' } : {}}>
      {/* Project Image Container */}
      <div className={`relative overflow-hidden z-0 ${isMobile ? 'h-48' : 'md:h-96'}`}>
        <img src={project.thumbnail} alt={project.name} className="w-full h-full object-cover" />

        <div className="absolute inset-0 bg-black bg-opacity-50 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <div className="flex space-x-4">
            <button 
              onClick={() => openModal(project)}
              className="btn-primary text-xs sm:text-sm md:text-base px-4 py-2 sm:px-6 sm:py-3"
            >
              View Details
            </button>
            <a 
              href={`https://${project.website}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary text-xs sm:text-sm md:text-base px-4 py-2 sm:px-6 sm:py-3"
            >
              Visit Site
            </a>
          </div>
        </div>
      </div>

      {/* Project Info Container */}
      <div className={`flex flex-col flex-grow relative z-20 bg-dark-secondary ${isMobile ? 'p-4' : 'p-8'}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold text-white ${isMobile ? 'text-lg' : 'text-2xl'}`}>{project.name}</h3>
          <span className="text-sm text-gray-400 bg-dark-accent px-3 py-1 rounded-full">
            {project.industry}
          </span>
        </div>
        
        <p className={`text-gray-300 leading-relaxed flex-grow line-clamp-3 ${isMobile ? 'text-sm mb-4' : 'mb-6'}`}>
          {project.overview}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-20">
      <Helmet>
        <title>Our Projects | ShopFlex Studios</title>
        <meta name="description" content="Explore our recent Shopify projects built for Egyptian fashion and cosmetics brands." />
        <meta property="og:title" content="Our Projects | ShopFlex Studios" />
        <meta property="og:description" content="Explore our recent Shopify projects built for Egyptian fashion and cosmetics brands." />
        <meta property="og:image" content="%PUBLIC_URL%/logo192.png" />
        <meta property="og:url" content="https://shopflexstudios.com/portfolio" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Projects | ShopFlex Studios" />
        <meta name="twitter:description" content="Explore our recent Shopify projects built for Egyptian fashion and cosmetics brands." />
        <meta name="twitter:image" content="%PUBLIC_URL%/logo192.png" />
      </Helmet>
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-dark-bg via-dark-secondary to-dark-bg">
        <div className="section-padding">
          <div className="container-max text-center">
            <h1 className="page-title text-5xl md:text-6xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Discover our latest Shopify projects. Each store is crafted with attention to detail, 
              optimized for performance, and designed to convert visitors into customers.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="section-padding">
          <div className="container-max">
            {/* Mobile/Tablet Slider */}
            <div className="lg:hidden">
              <Swiper
                modules={[Navigation]}
                spaceBetween={30}
                slidesPerView={1}
                slidesPerGroup={1}
                navigation={true}
                loop={true}
                onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
                className="portfolio-swiper"
                style={{ padding: '0 40px' }}
              >
                {projects.map((project) => (
                  <SwiperSlide key={project.id}>
                    <div className="portfolio-card snap-start w-11/12 xs:w-4/5 sm:w-3/5 md:w-2/3 lg:w-11/12 mx-auto flex-shrink-0" style={{ height: '300px' }}>
                      <ProjectCard project={project} isMobile={true} />
                    </div>

                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Carousel Indicators */}
              <div className="flex justify-center mt-6 space-x-2">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full focus:outline-none transition-colors duration-300 ${
                      currentSlide === index ? 'bg-white' : 'bg-gray-600'
                    }`}
                    onClick={() => {
                      const swiper = document.querySelector('.portfolio-swiper').swiper;
                      swiper.slideToLoop(index);
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop Grid */}
            <div className="hidden lg:grid sm:grid-cols-2 gap-12" style={{ maxWidth: '1200px', margin: '0 auto' }}>
              {projects.map((project, index) => (
                <div key={project.id} className="portfolio-card group" style={{ maxWidth: '550px', margin: '0 auto' }}>
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhyBuildOnShopify />

      {/* Call to Action */}
      <section className="py-20 bg-dark-secondary">
        <div className="section-padding">
          <div className="container-max text-center">
            <h2 className="gsap-fade-in text-4xl md:text-5xl font-bold mb-8">
              Ready to Join Our Portfolio?
            </h2>
            <p className="gsap-fade-in animation-delay-200 text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Let's create a stunning Shopify store that represents your brand and drives sales.
            </p>
            <a href="/contact" className="gsap-fade-in animation-delay-400 btn-primary">
              Start Your Project
            </a>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="overlay-dark" onClick={closeModal}></div>
          <div className="relative bg-dark-secondary rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
            {/* Close Button - positioned relative to the container */}
            <button 
              onClick={closeModal}
              className="absolute -top-3 -right-3 z-10 w-10 h-10 bg-dark-accent rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Content - this part can scroll */}
            <div className="overflow-y-auto p-8 flex-grow">
              {/* Header */}
              <img src={selectedProject.thumbnail} alt={selectedProject.name} className="w-full h-48 object-cover rounded-xl mb-8" />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2">
                  <h2 className="text-3xl font-bold text-white mb-4">{selectedProject.name}</h2>
                  <p className="text-gray-400 mb-2">{selectedProject.industry}</p>
                  <a 
                    href={`https://${selectedProject.website}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white hover:text-gray-300 transition-colors duration-300 mb-6 inline-block"
                  >
                    {selectedProject.website} ↗
                  </a>

                  <h3 className="text-xl font-semibold text-white mb-4">Overview</h3>
                  <p className="text-gray-300 mb-8 leading-relaxed">{selectedProject.overview}</p>

                  <h3 className="text-xl font-semibold text-white mb-4">Setup Highlights</h3>
                  <ul className="space-y-3">
                    {selectedProject.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-300">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sidebar */}
                <div className="flex flex-col justify-center">
                  <div className="space-y-4">
                    <a 
                      href={`https://${selectedProject.website}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-primary w-full text-center block text-xs sm:text-sm md:text-base px-4 py-2 sm:px-6 sm:py-3"
                    >
                      Visit Live Site
                    </a>
                    <a 
                      href="/contact"
                      className="btn-secondary w-full text-center block text-xs sm:text-sm md:text-base px-4 py-2 sm:px-6 sm:py-3"
                    >
                      Start Similar Project
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
