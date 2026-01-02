import React from 'react';
import Link from 'next/link';

/**
 * Global footer component
 * Clean, minimal design matching editorial aesthetic
 */
export function Footer() {
  const sections = [
    { label: 'Economy', href: '/sections/economy' },
    { label: 'Markets', href: '/sections/markets' },
    { label: 'Business', href: '/sections/business' },
    { label: 'Kosovo', href: '/sections/kosovo' },
  ];

  return (
    <footer style={{ backgroundColor: '#f9f9f7', borderTop: '1px solid #f0ede9' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-serif font-bold mb-3" style={{ color: '#181818' }}>
              Durion
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
              Independent newsroom focused on Kosovo's economy, markets, business, and major
              national developments.
            </p>
          </div>

          {/* Sections */}
          <div>
            <h4 className="font-sans font-semibold text-sm mb-4" style={{ color: '#181818' }}>
              Sections
            </h4>
            <ul className="space-y-2">
              {sections.map((section) => (
                <li key={section.href}>
                  <Link
                    href={section.href}
                    className="text-sm no-underline hover:opacity-70 transition-opacity"
                    style={{ color: '#666666' }}
                  >
                    {section.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-sans font-semibold text-sm mb-4" style={{ color: '#181818' }}>
              Information
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/privacy"
                  className="text-sm no-underline hover:opacity-70 transition-opacity"
                  style={{ color: '#666666' }}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="text-sm no-underline hover:opacity-70 transition-opacity"
                  style={{ color: '#666666' }}
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-sm no-underline hover:opacity-70 transition-opacity"
                  style={{ color: '#666666' }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            borderTop: '1px solid #f0ede9',
            paddingTop: '2rem',
            textAlign: 'center',
          }}
        >
          <p className="text-xs" style={{ color: '#999999' }}>
            © {new Date().getFullYear()} Durion. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
