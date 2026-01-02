import Link from 'next/link';
import Image from 'next/image';
import logo from '@/Images/Logo.png';

interface HeaderProps {
  sticky?: boolean;
}

/**
 * Global header component with curved SVG bottom divider
 * Full-width design with logo, centered navigation
 */
export function Header({ sticky = true }: HeaderProps) {
  const navLinks = [
    { label: 'Economy', href: '/sections/economy' },
    { label: 'Markets', href: '/sections/markets' },
    { label: 'Business', href: '/sections/business' },
    { label: 'Kosovo', href: '/sections/kosovo' },
  ];

  return (
    <header
      className={`relative w-full ${sticky ? 'sticky top-0 z-50' : ''}`}
      style={{
        backgroundColor: '#9e2a2b',
        paddingBottom: '80px',
      }}
    >
      {/* Black top banner with About Durion text */}
      <div
        className="w-full px-8 py-2"
        style={{ backgroundColor: '#000000' }}
      >
        <div
          className="text-sm font-semi"
          style={{ maxWidth: '1200px', margin: '0 auto', color: '#ffffff', fontFamily: 'Inter, system-ui, sans-serif' }}
        >
          contact@durion.co 
        </div>
      </div>

      {/* Header content - tall, full width */}
      <div
        className="h-32 flex items-center justify-between px-8"
        style={{ maxWidth: '1200px', margin: '0 auto' }}
      >
        {/* Logo - Left side, image placeholder */}
        <Link href="/" className="flex-shrink-0 hover:opacity-80 transition-opacity">
          <Image
            src={logo}
            alt="Durion Logo"
            width={220}
            height={220}
            priority
          />
        </Link>

        {/* Navigation - Centered */}
        <nav className="flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide no-underline hover:opacity-80 transition-opacity"
              style={{ color: '#f5f5f5' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right spacer for balance */}
        <div className="flex-shrink-0 w-12" />
      </div>

      {/* SVG Curved divider - smooth transition to white content */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ height: '80px' }}
      >
        <path d="M0,40 Q360,0 720,40 T1440,40 L1440,120 L0,120 Z" fill="white" />
      </svg>
    </header>
  );
}
