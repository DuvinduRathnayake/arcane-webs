export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        <p>© 2026 Arcane Web Solutions. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gray-900">
            Twitter
          </a>
          <a href="#" className="hover:text-gray-900">
            LinkedIn
          </a>
          <a href="#" className="hover:text-gray-900">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
