// components/Header/Header.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

const Header = () => {
  const pathname = usePathname();

  const isHomePage = pathname === '/';
  const isCatalogPage = pathname === '/catalog';

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link
          href="/"
          className={styles.logo}
        >
          <Image
            src="/images/logo.svg"
            alt="TravelTrucks"
            width={136}
            height={16}
            priority
          />
        </Link>

        <nav className={styles.nav}>
          <Link
            href="/"
            className={isHomePage ? styles.navLinkActive : styles.navLink}
          >
            Home
          </Link>
          <Link
            href="/catalog"
            className={isCatalogPage ? styles.navLinkActive : styles.navLink}
          >
            Catalog
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
