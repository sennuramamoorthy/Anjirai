'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? 'active' : '';
  };

  return (
    <header>
      <nav>
        <Link href="/" className="logo">Anjirai</Link>
        <ul className="nav-links">
          <li><Link href="/" className={isActive('/')}>Home</Link></li>
          <li><Link href="/about" className={isActive('/about')}>About</Link></li>
          <li><Link href="/posts" className={isActive('/posts')}>Posts</Link></li>
          <li><Link href="/contact" className={isActive('/contact')}>Contact Us</Link></li>
        </ul>
      </nav>
    </header>
  );
}
