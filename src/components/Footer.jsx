import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div>
          <img src="/logo.png" alt="BabyCode IELTS" className="h-10 mb-4" />
          <p className="text-sm leading-relaxed">
            Helping students achieve their dream IELTS scores with expert tutors,
            AI-powered tools, and personalized support.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Contact Us</h4>
          <p className="text-sm">Email: hello@babycode.example</p>
          <p className="text-sm">Phone: +91 90000 00000</p>
        </div>

  
        <div>
          <h4 className="font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#features" className="hover:text-white">Features</a></li>
            <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

      
        <div>
          <h4 className="font-semibold text-white mb-3">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white"><Facebook size={18} /></a>
            <a href="#" className="hover:text-white"><Twitter size={18} /></a>
            <a href="#" className="hover:text-white"><Linkedin size={18} /></a>
            <a href="#" className="hover:text-white"><Instagram size={18} /></a>
          </div>
        </div>
      </div>

   
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} BabyCode IELTS. All rights reserved.
      </div>
    </footer>
  );
}
