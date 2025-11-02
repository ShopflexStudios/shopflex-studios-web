import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg text-white">
      <Helmet>
        <title>Page Not Found | ShopFlex Studios</title>
        <meta name="description" content="Oops! The page you're looking for doesn't exist." />
      </Helmet>
      <div className="text-center py-20">
        <div className="text-9xl font-bold text-gray-300 mb-8">404</div>
        <h1 className="text-4xl font-bold mb-6">Page Not Found</h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Oops! This page doesn't exist. Head back to the <Link to="/" className="text-white hover:text-gray-300 underline">Home page</Link>.
        </p>
        <Link to="/" className="btn-primary inline-block">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
