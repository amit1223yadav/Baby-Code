import React from 'react'

export default function Hero(){
  return (
    <section className="gradient-hero text-white">
      <div className="max-w-6xl mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">Ace IELTS with expert coaching</h2>
          <p className="mt-4 text-lg text-indigo-100 max-w-xl">Personalized speaking practice, mock tests with AI band scoring, and guided strategy for every module.</p>
          <div className="mt-6 flex space-x-3">
            <a className="bg-white text-indigo-600 font-semibold px-5 py-3 rounded-md shadow-md" href="#features">Get Started</a>
            <a className="border border-white px-5 py-3 rounded-md" href="#contact">Contact Us</a>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-indigo-100">
            <li>Live speaking practice</li>
            <li>Mock tests</li>
            <li>AI band scorer</li>
            <li>Personal feedback</li>
          </ul>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-80 h-56 bg-white/20 rounded-xl flex items-center justify-center">
            <img src="https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="banner" className="w-full h-full object-cover rounded-xl"/>
          </div>
        </div>
      </div>
    </section>
  )
}
