import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-12 w-full py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600">
        
        {/* Left side: Links */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
          <a href="#" className="hover:underline">About</a>
          <a href="#" className="hover:underline">Accessibility</a>
          <a href="#" className="hover:underline">Privacy & Terms</a>
          <a href="#" className="hover:underline">Ad Choices</a>
          <a href="#" className="hover:underline">Advertising</a>
          <a href="#" className="hover:underline">Business Services</a>
        </div>

        {/* Right side: Copyright */}
        <div className="text-sm text-center md:text-right">
          &copy; {new Date().getFullYear()} LinkedIn Clone. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
