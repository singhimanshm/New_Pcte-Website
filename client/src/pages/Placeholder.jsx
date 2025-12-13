import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

const Placeholder = () => {
  const location = useLocation();
  const title = location.pathname.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || 'Page';

  return (
    <MainLayout>
      <div className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4">
           <h1 className="text-4xl font-bold capitalize mb-4">{title}</h1>
           <div className="flex items-center gap-2 text-sm text-gray-300 capitalize">
             <Link to="/" className="hover:text-primary">Home</Link> 
             <span>/</span> 
             <span>{title}</span>
           </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-2xl mx-auto border-2 border-dashed border-gray-300 rounded-lg p-12 bg-gray-50">
          <h2 className="text-2xl font-bold text-gray-700 mb-4 capitalize">{title} Content Coming Soon</h2>
          <p className="text-gray-500 mb-8">
            This page is currently under construction. Please check back later for updates regarding {title}.
          </p>
          <Link to="/" className="inline-block px-6 py-3 bg-primary text-white font-bold rounded-sm hover:bg-red-800 transition-colors">
            Back to Home
          </Link>
        </div>
      </div>
    </MainLayout>
  );
};

export default Placeholder;
