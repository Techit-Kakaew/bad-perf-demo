'use client'

// ============================================================
// ❌ BAD: ALL imports are static top-level — no dynamic() anywhere.
// The entire bundle (lodash + moment + framer-motion + recharts
// + react-icons) is downloaded and parsed before anything renders.
// ============================================================

import { useEffect, useState } from 'react'

// ❌ BAD: Full lodash default import — prevents tree-shaking (~72 KB min)
import _ from 'lodash'
import {
  orderBy, chain, map, filter, groupBy,
  sortBy, uniq, flatten, chunk,
} from 'lodash'

// ❌ BAD: moment.js — cannot be tree-shaken, ~67 KB min+gzip
import moment from 'moment'

// ❌ BAD: framer-motion imported statically — ~100 KB added to initial bundle
import { motion, AnimatePresence } from 'framer-motion'

// ❌ BAD: recharts imported statically — ~200 KB added to initial bundle
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts'

// ❌ BAD: react-icons — 30+ static imports
import { FiStar, FiArrowRight, FiTag, FiShoppingCart } from 'react-icons/fi'
import { AiFillStar, AiOutlineHeart } from 'react-icons/ai'
import { BsStarFill } from 'react-icons/bs'
import { MdLocalOffer, MdNewReleases, MdTrendingUp } from 'react-icons/md'
import { RiArrowRightLine } from 'react-icons/ri'

// ❌ BAD: Component imports are static — no dynamic() — so HeavyComponents'
// enormous dependency tree is bundled with this page unconditionally.
import {
  Navbar,
  ProductCard,
  ChartSection,
  TestimonialCard,
  TrustBadges,
  Footer,
} from '../components/HeavyComponents'

// ─── Static data ──────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: 'Pro Wireless Headphones XR-900',
    price: 299.99,
    rating: 5,
    reviews: 2847,
    badge: 'SALE',
    // ❌ BAD: Full-resolution Unsplash image (w=1600&q=100) for a thumbnail
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&q=100',
  },
  {
    id: 2,
    name: 'Luxury Leather Handbag Milano',
    price: 449.00,
    rating: 4,
    reviews: 1923,
    badge: 'NEW',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1600&q=100',
  },
  {
    id: 3,
    name: 'Swiss Precision Chronograph Watch',
    price: 899.00,
    rating: 5,
    reviews: 3104,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=100',
  },
  {
    id: 4,
    name: 'Professional DSLR Camera Kit',
    price: 1299.99,
    rating: 5,
    reviews: 4201,
    badge: 'HOT',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1600&q=100',
  },
  {
    id: 5,
    name: 'Limited Edition Sneaker Col.',
    price: 189.95,
    rating: 4,
    reviews: 5678,
    badge: 'SALE',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=100',
  },
  {
    id: 6,
    name: 'Artisan Skincare Gift Set',
    price: 129.00,
    rating: 4,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=1600&q=100',
  },
  {
    id: 7,
    name: 'Designer Sunglasses Aviator Pro',
    price: 249.00,
    rating: 5,
    reviews: 1456,
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1600&q=100',
  },
  {
    id: 8,
    name: 'Specialty Coffee Maker Deluxe',
    price: 349.00,
    rating: 4,
    reviews: 3201,
    badge: 'NEW',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=100',
  },
]

const TESTIMONIALS = [
  {
    name: 'Sarah Mitchell',
    role: 'Verified Buyer',
    rating: 5,
    text: 'Absolutely incredible quality. The headphones arrived quickly and the sound quality is out of this world. Will definitely be shopping here again!',
    avatar: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&q=100',
  },
  {
    name: 'James Thornton',
    role: 'Premium Member',
    rating: 5,
    text: 'The watch I ordered exceeded all my expectations. Packaging was luxurious and the timepiece itself is a masterpiece of engineering.',
    avatar: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=100',
  },
  {
    name: 'Priya Patel',
    role: 'Style Blogger',
    rating: 4,
    text: 'Love my new handbag! The leather is buttery soft and the craftsmanship is impeccable. Customer service was also top-notch.',
    avatar: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1600&q=100',
  },
  {
    name: 'Carlos Rivera',
    role: 'Tech Enthusiast',
    rating: 5,
    text: 'The camera kit is professional grade. Delivery was fast and the gear was exactly as described. Best online shopping experience I have had.',
    avatar: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1600&q=100',
  },
]

// ─── Heavy array factory ──────────────────────────────────────
// ❌ BAD: Creates 15 000 objects with Math.random() + moment() — expensive
// per call; called directly in the component body so it re-runs on EVERY render.
function buildHeavyArray() {
  return Array.from({ length: 15_000 }, (_, i) => ({
    id: i,
    value: Math.random() * 1000,
    // ❌ BAD: moment() called 15 000 times inside here
    date: moment().subtract(i, 'days').format('YYYY-MM-DD'),
    timestamp: moment().subtract(i, 'hours').fromNow(),
    name: `Product ${i}`,
    sku: `SKU-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    category: ['electronics', 'clothing', 'accessories', 'footwear'][i % 4],
    inStock: Math.random() > 0.3,
    price: Math.random() * 500,
    rating: Math.random() * 5,
  }))
}

// ─── Mini sparkline data ──────────────────────────────────────
const sparkData = [
  { v: 30 }, { v: 45 }, { v: 28 }, { v: 80 }, { v: 55 },
  { v: 92 }, { v: 68 }, { v: 74 }, { v: 88 }, { v: 95 },
]

// ─── Main page component ──────────────────────────────────────
export default function HomePage() {
  const [cartCount, setCartCount] = useState(0)

  // ❌ BAD: buildHeavyArray() called directly in component body (not inside useEffect
  // or useMemo) — executes on EVERY render, creating 15 000 objects each time.
  const heavyData = buildHeavyArray()

  // ❌ BAD: _.orderBy on 15 000-item array directly in render — no useMemo
  const sortedByValue = _.orderBy(heavyData, ['value'], ['desc'])

  // ❌ BAD: _.chain().filter().groupBy() on 15 000 items directly in render
  const groupedByCategory = _.chain(heavyData)
    .filter((d) => d.value > 500)
    .groupBy('category')
    .value()

  // ❌ BAD: More lodash transformations without memoisation
  const topItems     = sortBy(heavyData, 'price').slice(0, 100)
  const uniqueDates  = uniq(map(heavyData.slice(0, 500), 'date'))
  const chunkedItems = chunk(sortedByValue.slice(0, 1000), 10)

  useEffect(() => {
    // ❌ BAD: Synchronous blocking loop of 8 000 000 iterations runs on mount.
    // This executes entirely on the main thread with no setTimeout or
    // requestIdleCallback, freezing UI interaction for several seconds
    // and spiking Total Blocking Time (TBT) on Lighthouse.
    let blockingSum = 0
    for (let i = 0; i < 8_000_000; i++) {
      blockingSum += Math.sqrt(i) * Math.sin(i)
    }
    console.log('🔴 Blocking loop finished. Result:', blockingSum)
  }, []) // empty deps — runs once on mount

  return (
    <main className="min-h-screen bg-gray-50">
      {/* ── Navbar ─────────────────────────────────────────── */}
      <Navbar />

      {/* ── Announcement bar ────────────────────────────────── */}
      <div className="bg-indigo-600 text-white text-sm py-2 text-center font-medium">
        <span className="flex items-center justify-center gap-2">
          <MdLocalOffer />
          {/* ❌ BAD: moment() called directly in JSX — recomputes on every render */}
          🎉 Summer Sale ends {moment().add(7, 'days').format('dddd, MMMM Do')} — Use code SAVE20
          <RiArrowRightLine />
        </span>
      </div>

      {/* ── Hero banner ─────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 text-white overflow-hidden">
        {/* ❌ BAD: Hero <img> with no height attribute — page layout shifts dramatically
                   when this 1600px image loads; causes large CLS score */}
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=100"
          alt="Hero background"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          // ❌ BAD: No width/height attributes
          // ❌ BAD: No loading="lazy" — eagerly loaded even though it is decorative
        />
        <div className="relative max-w-7xl mx-auto px-4 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-1 text-sm font-medium mb-6">
              <BsStarFill className="text-yellow-400" />
              {/* ❌ BAD: moment() in JSX — fresh call on every render */}
              Summer Collection {moment().format('YYYY')} — Up to 40% Off
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Playfair Display' }}>
              Elevate Your<br />
              <span className="text-yellow-400">Everyday Style</span>
            </h1>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Discover premium products curated for the discerning shopper.
              {/* ❌ BAD: moment() in JSX — called again on every render */}
              &nbsp;Free shipping on orders placed before {moment().add(3, 'days').format('MMMM Do')}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-indigo-900 font-bold px-8 py-4 rounded-full text-lg flex items-center justify-center gap-2 shadow-xl"
              >
                Shop Now <FiArrowRight />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg flex items-center justify-center gap-2"
              >
                View Lookbook <MdNewReleases />
              </motion.button>
            </div>

            {/* Mini sparkline in hero */}
            <div className="mt-12 opacity-60 flex justify-center">
              <ResponsiveContainer width={240} height={60}>
                <LineChart data={sparkData}>
                  <Line type="monotone" dataKey="v" stroke="#fff" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Category chips ───────────────────────────────────── */}
      <section className="bg-white border-b py-6">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-3 overflow-x-auto pb-2">
          {['All', 'Electronics', 'Fashion', 'Watches', 'Bags', 'Shoes', 'Beauty', 'Sports', 'Home'].map((cat) => (
            <button
              key={cat}
              className="flex-shrink-0 px-5 py-2 rounded-full border text-sm font-medium hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── Products grid ────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-indigo-500 font-semibold uppercase tracking-widest text-sm flex items-center gap-1">
                <FiTag /> Featured
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mt-1" style={{ fontFamily: 'Playfair Display' }}>
                Best Sellers
              </h2>
              <p className="text-gray-500 mt-2">
                {/* ❌ BAD: moment() called in JSX, also uses our 15k-item heavyData */}
                Updated {moment().fromNow()} · Showing {PRODUCTS.length} of {heavyData.length.toLocaleString()} products
              </p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-indigo-600 font-semibold hover:underline">
              View All <RiArrowRightLine />
            </button>
          </div>

          {/* ❌ BAD: No loading="lazy" on any of these images — all 8 load immediately */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Stats bar using the unsorted/sorted heavy data */}
          <div className="mt-12 bg-indigo-50 rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Total Products', value: heavyData.length.toLocaleString(), icon: <FiShoppingCart /> },
              {
                // ❌ BAD: _.filter on 15k array directly in render
                label: 'In Stock',
                value: filter(heavyData, 'inStock').length.toLocaleString(),
                icon: <MdTrendingUp />,
              },
              {
                // ❌ BAD: groupBy on 15k array directly in render
                label: 'Categories',
                value: Object.keys(groupedByCategory).length,
                icon: <FiTag />,
              },
              { label: 'Unique Dates', value: uniqueDates.length.toLocaleString(), icon: <AiOutlineHeart /> },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl text-indigo-600 flex justify-center mb-1">{stat.icon}</div>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust badges ─────────────────────────────────────── */}
      <TrustBadges />

      {/* ── Promo banner ─────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-yellow-400 to-orange-500 p-10 md:p-16">
            {/* ❌ BAD: <img> with no width/height causes CLS when it loads */}
            <img
              src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=1600&q=100"
              alt="Promo background"
              className="absolute inset-0 w-full h-full object-cover opacity-25"
              // ❌ BAD: No width/height attributes, no loading="lazy"
            />
            <div className="relative text-white max-w-xl">
              <span className="inline-block bg-white/30 rounded-full px-4 py-1 text-sm font-bold mb-4">
                Limited Time Offer
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display' }}>
                Up to 50% Off<br />Premium Brands
              </h2>
              <p className="text-white/90 text-lg mb-8">
                {/* ❌ BAD: Another moment() in JSX */}
                Offer valid until {moment().endOf('month').format('MMMM Do, YYYY')}.
                Don&apos;t miss out on exclusive savings.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-white text-orange-600 font-bold px-8 py-4 rounded-full text-lg flex items-center gap-2 shadow-lg"
              >
                Claim Offer <FiArrowRight />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Charts ───────────────────────────────────────────── */}
      <ChartSection />

      {/* ── Testimonials ─────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-indigo-500 font-semibold uppercase tracking-widest text-sm">Reviews</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2" style={{ fontFamily: 'Playfair Display' }}>
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center gap-1 mt-3">
              {[...Array(5)].map((_, i) => (
                <AiFillStar key={i} className="text-yellow-400" size={20} />
              ))}
              <span className="ml-2 text-gray-600 font-semibold">4.9 / 5 from 14,200+ reviews</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ───────────────────────────────────────── */}
      <section className="py-16 bg-gray-900 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'Playfair Display' }}>
            Join 120,000+ Shoppers
          </h2>
          <p className="text-gray-400 mb-8">
            Get exclusive deals, new arrivals, and style inspiration delivered to your inbox.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-gray-800 border border-gray-700 rounded-full px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-full transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <Footer />
    </main>
  )
}
