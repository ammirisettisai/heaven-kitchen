import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import CardSwap, { Card } from './CardSwap';

export interface MenuDish {
  id: string;
  name: string;
  category: 'starters' | 'mains' | 'desserts' | 'beverages';
  tag: string;
  price: string;
  dietary: string;
  calories: string;
  description: string;
  image: string;
}

const MENU_ITEMS: MenuDish[] = [
  {
    id: 'burrata-fig',
    name: 'Heirloom Burrata & Fig Oil',
    category: 'starters',
    tag: "Chef's Signature",
    price: '$22',
    dietary: 'Vegetarian • GF',
    calories: '240 kcal',
    description: 'Hand-pulled artisanal burrata, charred black mission figs, toasted pistachio dukkah, and cold-pressed fig leaf oil.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'morel-veloute',
    name: 'Wild Morel & Truffle Velouté',
    category: 'starters',
    tag: 'Foraged',
    price: '$26',
    dietary: 'Plant-Based',
    calories: '290 kcal',
    description: 'Silky forest mushroom consommé poured tableside over roasted hazelnut praline, thyme foam, and shaved black truffle.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'saffron-lamb',
    name: 'Saffron Herb-Crusted Lamb',
    category: 'mains',
    tag: 'Wood-Fired',
    price: '$48',
    dietary: 'Gluten-Free',
    calories: '620 kcal',
    description: 'Pasture-raised rack glazed in Kashmiri saffron jus, smoked parsnip purée, charred baby leeks, and rosemary ash.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'lemongrass-bass',
    name: 'Lemongrass Glazed Sea Bass',
    category: 'mains',
    tag: 'Coastal Harvest',
    price: '$44',
    dietary: 'Dairy-Free • GF',
    calories: '510 kcal',
    description: 'Line-caught Chilean sea bass seared over binchotan charcoal with coconut-turmeric emulsion and crispy lotus root.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cardamom-tart',
    name: 'Cardamom & Rose Silk Tart',
    category: 'desserts',
    tag: 'Botanical Sweet',
    price: '$18',
    dietary: 'Vegetarian',
    calories: '360 kcal',
    description: 'Almond-sablé crust filled with green cardamom white chocolate ganache, Damascus rosewater gel, and 24k gold leaf.',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'tulsi-elixir',
    name: 'Smoked Tulsi & Yuzu Elixir',
    category: 'beverages',
    tag: 'Zero-Proof Elixir',
    price: '$16',
    dietary: 'Ayurvedic Tonic',
    calories: '85 kcal',
    description: 'Sacred holy basil hydrosol, wild mountain honey, sparkling yuzu juice, and aromatic cedarwood smoke infusion.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'starters', label: 'Starters' },
  { id: 'mains', label: 'Main Course' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'beverages', label: 'Beverages' }
] as const;

export const HeavenKitchenMenuShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [replayKey, setReplayKey] = useState<number>(0);

  const visibleItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const featuredDish = visibleItems[focusedIndex % visibleItems.length] ?? visibleItems[0];

  return (
    <section id="menu" className="bg-[#EFE9DD] py-24 px-6 md:px-12 text-[#1A241E]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#C5A059] mb-3">
            Seasonal Tasting &amp; À La Carte
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-medium text-[#1B3022] leading-tight">
            Signature <em className="italic text-[#C5A059] font-normal">Creations</em>
          </h2>
          <p className="mt-3 text-[#55635A]">
            Interactive 3D tasting stack—hover to pause, click a card to spotlight course details, or filter by course.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-[#FDFBF7]/90 border border-[#C5A059]/30 rounded-full w-fit mx-auto mb-14">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setFocusedIndex(0);
                  setReplayKey((k) => k + 1);
                }}
                className={`px-5 py-2 rounded-full text-xs font-medium uppercase tracking-[0.14em] transition-all duration-300 ${
                  isActive
                    ? 'bg-[#1B3022] text-[#F9F6F0] shadow-md'
                    : 'text-[#55635A] hover:text-[#1B3022]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Split Layout: Left Spotlight Card Details + Right GSAP CardSwap Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              {featuredDish && (
                <motion.div
                  key={featuredDish.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#FDFBF7] border border-[#C5A059]/30 rounded-3xl p-8 shadow-[0_18px_45px_rgba(27,48,34,0.08)]"
                >
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C5A059] font-semibold mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{featuredDish.tag}</span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <h3 className="font-serif text-3xl font-semibold text-[#1B3022]">
                      {featuredDish.name}
                    </h3>
                    <span className="font-serif text-2xl font-semibold text-[#C5A059]">
                      {featuredDish.price}
                    </span>
                  </div>

                  <p className="text-[#55635A] leading-relaxed mb-6">
                    {featuredDish.description}
                  </p>

                  <div className="pt-4 border-t border-[#1B3022]/10 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#4A6653]">
                    <span>{featuredDish.dietary}</span>
                    <span>{featuredDish.calories}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#1B3022]/25 text-xs uppercase tracking-[0.15em] text-[#1B3022] hover:bg-[#1B3022] hover:text-[#F9F6F0] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Stack</span>
            </button>
          </div>

          <div className="lg:col-span-7 flex justify-center py-6 overflow-visible">
            <CardSwap
              key={`${activeCategory}-${replayKey}`}
              width={400}
              height={320}
              cardDistance={42}
              verticalDistance={38}
              delay={4200}
              pauseOnHover={true}
              skewAmount={4}
              easing="elastic"
              onCardClick={(idx) => setFocusedIndex(idx)}
            >
              {visibleItems.map((dish, idx) => (
                <Card
                  key={dish.id}
                  onClick={() => setFocusedIndex(idx)}
                  className="p-0 overflow-hidden group cursor-pointer"
                >
                  <div className="relative h-full w-full flex flex-col">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#132218]/90 via-[#132218]/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-[#F9F6F0]">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#D8B878]">
                          {dish.tag}
                        </span>
                        <span className="font-serif text-xl font-semibold text-[#D8B878]">
                          {dish.price}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-medium leading-snug">
                        {dish.name}
                      </h3>
                      <p className="text-xs text-[#F9F6F0]/80 line-clamp-2 mt-1">
                        {dish.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeavenKitchenMenuShowcase;
