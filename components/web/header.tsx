'use client';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { LocaleSwitcher } from '../shared/lang-switch';
import { motion, AnimatePresence } from 'motion/react';
import { IconMenu2, IconX } from '@tabler/icons-react';
import { Button } from '../ui/button';

interface HeaderProps {}

type HeaderLinks = {
  label: string;
  href: string;
};

const Header = () => {
  const t = useTranslations('Shared');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const headerLinks: HeaderLinks[] = [
    { label: t('links.home'), href: '/' },
    { label: t('links.find'), href: '/about' },
    { label: t('links.contact'), href: '/contact' },
    { label: t('links.help'), href: '/help' },
  ];

  return (
    <>
      <header className="sticky top-2 bg-white z-50 border-b md:border-none border-muted w-full p-2 md:max-w-7xl flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">{t('appName')}</h1>
        <nav className="relative">
          <ul className="hidden md:flex gap-6">
            <div className="w-20">
              <LocaleSwitcher />
            </div>
            {headerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex md:hidden items-center gap-2">
            <div className="w-20">
              <LocaleSwitcher />
            </div>
            <Button
              className="p-0"
              size={'icon'}
              variant={'ghost'}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <IconX className="cursor-pointer" size={25} />
              ) : (
                <IconMenu2 className="cursor-pointer" size={25} />
              )}
            </Button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[73px] left-0 right-0 w-full bg-white z-40 border-b border-border md:hidden overflow-hidden"
          >
            <ul className="flex flex-col gap-6 p-8">
              {headerLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <a
                    href={link.href}
                    className="block text-lg font-medium hover:text-primary"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
