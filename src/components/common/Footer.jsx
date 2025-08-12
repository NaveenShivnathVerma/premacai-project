
function Footer() {
  
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-4 text-center">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} <span className="font-semibold text-green-600">PremacAI</span>. All rights reserved.
        </p>
    </footer>
  );
}

export default Footer;