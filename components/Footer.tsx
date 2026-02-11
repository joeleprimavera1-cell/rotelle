import React from 'react';
import { ShoppingBag, Instagram, Facebook, Twitter } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <div className="bg-brand-600 p-1.5 rounded-lg mr-2">
                <ShoppingBag className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg text-slate-900">Rotella.com</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Il primo marketplace italiano dedicato esclusivamente al mondo del pattinaggio. Compra e vendi in sicurezza.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Marketplace</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/marketplace" className="hover:text-brand-600">Tutti gli annunci</Link></li>
              <li><Link href="/verified" className="hover:text-brand-600">Negozi verificati</Link></li>
              <li><Link href="/promotions" className="hover:text-brand-600">Promozioni</Link></li>
              <li><Link href="/size-guide" className="hover:text-brand-600">Guida alle taglie</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Supporto</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/help" className="hover:text-brand-600">Centro assistenza</Link></li>
              <li><Link href="/selling-rules" className="hover:text-brand-600">Regole di vendita</Link></li>
              <li><Link href="/safety" className="hover:text-brand-600">Sicurezza</Link></li>
              <li><Link href="/contact" className="hover:text-brand-600">Contattaci</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Seguici</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>&copy; 2026 Rotella.com. Tutti i diritti riservati.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-gray-600">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-600">Termini</Link>
            <Link href="/cookies" className="hover:text-gray-600">Cookie</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
