import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Mail } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed!",
        description: "You've been subscribed to our newsletter.",
      });
      setEmail('');
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="h-10 w-32 bg-gradient-to-r from-orange-500 to-orange-600 rounded flex items-center justify-center text-white font-bold text-lg mb-4">
              POOJARA
            </div>
            <p className="text-sm mb-4">
              Your trusted destination for mobile phones, electronics, and home appliances with 30-min delivery.
            </p>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-white font-semibold mb-4">Policies</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/cms/privacy-policy" className="hover:text-orange-500 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/cms/return-policy" className="hover:text-orange-500 transition-colors">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link to="/cms/terms-and-conditions" className="hover:text-orange-500 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/cms/shipping-policy" className="hover:text-orange-500 transition-colors">
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Know Us */}
          <div>
            <h3 className="text-white font-semibold mb-4">Know Us</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/cms/about-us" className="hover:text-orange-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-orange-500 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-orange-500 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/store-locator" className="hover:text-orange-500 transition-colors">
                  Store Locator
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Stay in the Loop</h3>
            <p className="text-sm mb-4">Subscribe to our newsletter for updates and offers.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                required
              />
              <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
                <Mail className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2025 Poojara Telecom. All rights reserved.</p>
            <div className="text-gray-400">
              <p>Registered Office Address:</p>
              <p>Poojara Corporate House, Amrut Commercial Center, Sardarnagar Rd, Rajkot- 360001, Gujarat, India</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;