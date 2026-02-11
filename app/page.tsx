import React from 'react';
import { Search, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

const CATEGORIES = [
  'Artistico',
  'Corsa',
  'Hockey',
  'Derby',
  'Skateboard',
  'Freestyle',
  'Aggressive',
  'Fitness',
  'Ghiaccio'
];

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { status: 'attivo' },
    take: 8,
    orderBy: [
      { isPromoted: 'desc' },
      { createdAt: 'desc' },
    ],
    include: {
      ProductImage: { orderBy: { order: 'asc' }, take: 1 },
      User: {
        select: {
          id: true,
          name: true,
          location: true,
        },
      },
    },
  });

  const featuredProducts = products.filter(p => p.isPromoted);
  const recentProducts = products.filter(p => !p.isPromoted);

  return (
    <div className="font-sans text-slate-600 antialiased selection:bg-brand-200 selection:text-brand-900">
      <Header />
      <main>
        {/* Hero Section - Minimal & Elegant */}
        <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">

              {/* Left Content */}
              <div className="max-w-2xl">
                <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
                  Vendi velocemente, <br />
                  <span className="text-brand-600">acquista in sicurezza,</span> <br />
                  pattina senza limiti.
                </h1>
                <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
                  Rotella.com è la prima piattaforma verticale in Italia dedicata esclusivamente alla compravendita di attrezzatura tecnica da pattinaggio.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 max-w-md mb-10">
                  <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm shadow-sm transition-shadow"
                      placeholder="Cosa stai cercando?"
                    />
                  </div>
                  <Link href="/marketplace">
                    <Button className="whitespace-nowrap shadow-lg shadow-brand-200">
                      Esplora <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-x-8 gap-y-4 grayscale opacity-50 mt-12">
                  {/* Brand Logos */}
                  <span className="font-bold text-xl text-slate-800 tracking-wider">EDEA</span>
                  <span className="font-bold text-xl text-slate-800 tracking-wider">RISPORT</span>
                  <span className="font-bold text-xl text-slate-800 tracking-wider whitespace-nowrap">ROLL-LINE</span>
                  <span className="font-bold text-xl text-slate-800 tracking-wider hidden sm:inline-block">BAUER</span>
                </div>
              </div>

              {/* Right Visual (Hero Image Composition) */}
              <div className="relative hidden lg:block h-[600px] w-full">
                {/* Abstract Background Shape */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-50/50 rounded-full blur-3xl -z-10"></div>

                {/* Main Hero Image */}
                <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-700 ease-out">
                  <img
                    src="https://images.unsplash.com/photo-1557166983-5939644443a0?q=80&w=1000&auto=format&fit=crop"
                    alt="Skater tying skates"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>

                {/* Floating Element 1: Recent Sale */}
                <div className="absolute top-20 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <span className="material-symbols-outlined filled-icon">check_circle</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Appena venduto</p>
                    <p className="text-sm font-bold text-slate-900">Edea Ice Fly</p>
                  </div>
                </div>

                {/* Floating Element 2: Trusted Badge */}
                <div className="absolute bottom-24 -right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-4">
                  <div className="flex -space-x-2">
                    <img src="https://picsum.photos/50/50?random=10" className="w-8 h-8 rounded-full border-2 border-white" alt="user" />
                    <img src="https://picsum.photos/50/50?random=11" className="w-8 h-8 rounded-full border-2 border-white" alt="user" />
                    <img src="https://picsum.photos/50/50?random=12" className="w-8 h-8 rounded-full border-2 border-white" alt="user" />
                  </div>
                  <div>
                    <div className="flex items-center text-yellow-400 text-xs mb-0.5">
                      <span className="material-symbols-outlined filled-icon text-sm">star</span>
                      <span className="material-symbols-outlined filled-icon text-sm">star</span>
                      <span className="material-symbols-outlined filled-icon text-sm">star</span>
                      <span className="material-symbols-outlined filled-icon text-sm">star</span>
                      <span className="material-symbols-outlined filled-icon text-sm">star</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900">10k+ Pattinatori felici</p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Featured Products */}
        {featuredProducts.length > 0 && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-8">
                <h2 className="text-3xl font-bold text-slate-900">In Evidenza</h2>
                <Link href="/marketplace?promoted=true" className="text-brand-600 font-medium hover:text-brand-700 flex items-center">
                  Vedi tutti <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={{
                      ...product,
                      imageUrl: product.ProductImage[0]?.url || '',
                      images: product.ProductImage.map((img: any) => img.url),
                      seller: product.User,
                    } as any}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Categories Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-3xl font-bold text-slate-900">Esplora per disciplina</h2>
              <Link href="/marketplace" className="text-brand-600 font-medium hover:text-brand-700 flex items-center">
                Vedi tutte <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-9 gap-4">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  href={`/marketplace?category=${cat}`}
                  className="flex flex-col items-center p-4 rounded-xl bg-gray-50 hover:bg-brand-50 border border-transparent hover:border-brand-200 transition-all cursor-pointer group"
                >
                  <div className="h-12 w-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform text-2xl">
                    {/* Simple emojis as placeholders for icons */}
                    {cat === 'Artistico' && '🩰'}
                    {cat === 'Hockey' && '🏒'}
                    {cat === 'Corsa' && '🏎️'}
                    {cat === 'Derby' && '🛼'}
                    {cat === 'Skateboard' && '🛹'}
                    {cat === 'Ghiaccio' && '❄️'}
                    {!['Artistico', 'Hockey', 'Corsa', 'Derby', 'Skateboard', 'Ghiaccio'].includes(cat) && '⛸️'}
                  </div>
                  <span className="text-xs font-semibold text-gray-700 group-hover:text-brand-700 text-center">{cat}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Products */}
        {recentProducts.length > 0 && (
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-8">
                <h2 className="text-3xl font-bold text-slate-900">Annunci recenti</h2>
                <Link href="/marketplace?sort=newest" className="text-brand-600 font-medium hover:text-brand-700 flex items-center">
                  Vedi tutti <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {recentProducts.slice(0, 4).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={{
                      ...product,
                      imageUrl: product.ProductImage[0]?.url || '',
                      images: product.ProductImage.map((img: any) => img.url),
                      seller: product.User,
                    } as any}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Trust Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="p-6 rounded-2xl bg-gray-50">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Pagamenti Sicuri</h3>
                <p className="text-gray-500 text-sm">Il tuo denaro è al sicuro nel nostro escrow fino alla consegna dell'oggetto.</p>
              </div>
              <div className="p-6 rounded-2xl bg-gray-50">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Spedizioni Integrate</h3>
                <p className="text-gray-500 text-sm">Etichette di spedizione generate automaticamente e pacchi tracciati.</p>
              </div>
              <div className="p-6 rounded-2xl bg-gray-50">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <RotateCcw className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Garanzia Rotella</h3>
                <p className="text-gray-500 text-sm">L'oggetto non è come descritto? Ti rimborsiamo completamente.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
