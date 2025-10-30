import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
// import logo from "figma:asset/51bf41e59453adc5bff63edd866cc864be1e875e.png";
import logo from "../../assets/Jaegwad/Logo bg.png"

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand Column */}
            <div className="md:col-span-2">
              <img src={logo} alt="Jaegwad Logo" className="h-16 w-auto mb-4 brightness-0 invert" />
              <p className="text-neutral-400 mb-6">
                Crafting premium leather goods with passion and precision. From creation to refurbishing, we're dedicated to excellence in every stitch.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="p-2 bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="p-2 bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                    Collections
                  </a>
                </li>
                <li>
                  <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="mb-4">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-neutral-400 mt-0.5" />
                  <span className="text-neutral-400">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-neutral-400 mt-0.5" />
                  <span className="text-neutral-400">info@jaegwad.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-neutral-400 mt-0.5" />
                  <span className="text-neutral-400">123 Leather St, Craft City</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-neutral-400">
              © {new Date().getFullYear()} Jaegwad. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
