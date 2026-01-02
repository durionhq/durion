import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Durion</h3>
            <p className="text-sm">
              Your trusted source for the latest news and stories.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Sections</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/sections/politics" className="hover:text-white transition-colors">
                  Politics
                </Link>
              </li>
              <li>
                <Link href="/sections/sports" className="hover:text-white transition-colors">
                  Sports
                </Link>
              </li>
              <li>
                <Link href="/sections/technology" className="hover:text-white transition-colors">
                  Technology
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">About</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <p className="text-sm">
              Follow us on social media for the latest updates.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Durion Newspaper. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

