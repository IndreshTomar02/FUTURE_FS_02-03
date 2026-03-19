import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-earth-800 text-white">
      <div className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">🌿</span>
              </div>
              <span className="font-hindi text-2xl font-bold">रघु श्याम</span>
            </div>
            <p className="text-earth-300 text-sm leading-relaxed">
              Pure, organic produce from our farm to your table.
              Nurturing the earth, nourishing your family.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-primary-300">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/#products" className="text-earth-300 hover:text-primary-400 transition-colors text-sm">Products</a></li>
              <li><a href="/#about" className="text-earth-300 hover:text-primary-400 transition-colors text-sm">About Us</a></li>
              <li><a href="/#contact" className="text-earth-300 hover:text-primary-400 transition-colors text-sm">Contact</a></li>
              <li><a href="/#suggestions" className="text-earth-300 hover:text-primary-400 transition-colors text-sm">Suggestions</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 text-primary-300">Contact</h4>
            <ul className="space-y-2 text-sm text-earth-300">
              <li>📧 info@raghushyam.com</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 Organic Farm, Rural India</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-earth-700 text-center text-earth-400 text-sm">
          <p>© {new Date().getFullYear()} Raghushyam Organic Farms. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
