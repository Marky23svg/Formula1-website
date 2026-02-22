import F1logo from "./assets/f1logo.png";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t-2 border-red-600/30 pt-8 pb-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          
          {/* Logo and Fan Note */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <img src={F1logo} className="h-6" alt="F1 Logo" />
              <span className="text-white font-bold text-lg">FORMULA 1</span>
            </div>
            <p className="text-gray-400 text-sm mb-2">
              A fan-made website dedicated to the pinnacle of motorsport.
            </p>
            <p className="text-amber-400 text-xs italic">
              This is a non-official fan website ✦
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-md mb-3 border-b border-red-600/50 pb-1">QUICK LINKS</h3>
            <ul className="space-y-1">
              <li><a href="#frontpage" className="text-gray-400 hover:text-red-500 transition text-sm">Main Page</a></li>
              <li><a href="#home" className="text-gray-400 hover:text-red-500 transition text-sm">Home</a></li>
              <li><a href="#standings" className="text-gray-400 hover:text-red-500 transition text-sm">Standings</a></li>
            </ul>
          </div>

          {/* Created By */}
          <div>
            <h3 className="text-white font-semibold text-md mb-3 border-b border-red-600/50 pb-1">CREATED BY</h3>
            <p className="text-white font-medium">Mark Justin Canuel</p>
            <p className="text-gray-400 text-sm mt-1">Web Developer & F1 Fan</p>
            
            {/* Social placeholders (optional) */}
            <div className="flex gap-3 mt-3">
              <span className="text-gray-500 text-xs">© {currentYear}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Fan Note & Copyright */}
        <div className="border-t border-gray-800 pt-4 mt-2 text-center">
          <p className="text-gray-500 text-xs">
            This website is a <span className="text-amber-400">fan-made project</span> and is not affiliated with 
            Formula 1, its teams, or its partners. All trademarks and copyrights are property of their respective owners.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            © {currentYear} Mark Justin Canuel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;