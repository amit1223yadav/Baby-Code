import React from 'react';

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        
        <div className="flex items-center space-x-3">
          <img src="/logo.png" alt="logo" className="w-16 h-16 object-contain" />
          <div>
            <h1 className="text-lg font-semibold">BabyCode IELTS</h1>
            <p className="text-sm text-gray-500">Full Stack Development</p>
          </div>
        </div>

        <nav className="hidden md:flex space-x-6 text-gray-700">
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#testimonials" className="hover:text-indigo-600">Testimonials</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
        </nav>

       
        <div className="hidden md:block">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
            Enroll Now
          </button>
        </div>

      
        <div className="md:hidden">
          <button aria-label="menu">☰</button>
        </div>
      </div>
    </header>
  );
}
