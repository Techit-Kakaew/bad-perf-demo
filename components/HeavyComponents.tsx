'use client'

// ============================================================
// ❌ BAD: Every import is static at the top level — no dynamic()
// or React.lazy(). The entire dependency tree is bundled into
// the initial JS payload and must download + parse before the
// page becomes interactive.
// ============================================================

// ❌ BAD: Full lodash default + 15 named imports — ~72 KB min (no tree-shaking with default import)
import _ from 'lodash'
import {
  orderBy, chain, map, filter, reduce,
  groupBy, sortBy, uniq, flatten, chunk,
  debounce, throttle, merge, cloneDeep, isEqual,
} from 'lodash'

// ❌ BAD: moment.js is ~67 KB min+gzip and has no tree-shaking
import moment from 'moment'

// ❌ BAD: framer-motion — 12 named imports, ~100 KB min+gzip
import {
  motion,
  AnimatePresence,
  useAnimation,
  useInView,
  useScroll,
  useTransform,
  useMotionValue,
  useVelocity,
  useSpring,
  useCycle,
  LayoutGroup,
  Reorder,
} from 'framer-motion'

// ❌ BAD: recharts — 20 named imports, ~200 KB min+gzip
import {
  LineChart, BarChart, AreaChart, PieChart,
  ComposedChart, RadarChart, ScatterChart,
  Line, Bar, Area, Pie, Cell,
  Radar, Scatter,
  XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

// ❌ BAD: 30+ react-icons — each icon file is separately bundled but still adds up
import { FiShoppingCart, FiHeart, FiSearch, FiUser, FiMenu, FiX, FiStar,
         FiChevronRight, FiArrowRight, FiTruck, FiShield, FiRefreshCw,
         FiPackage, FiBell, FiCreditCard, FiGift, FiTag, FiCheck } from 'react-icons/fi'
import { AiOutlineShoppingCart, AiFillStar, AiOutlineHeart, AiFillHeart,
         AiOutlineEye, AiOutlineUser, AiFillHome, AiOutlinePhone,
         AiOutlineMail } from 'react-icons/ai'
import { BsCart3, BsHeart, BsHeartFill, BsSearch, BsBell, BsGlobe,
         BsCreditCard, BsShieldCheck, BsTruck, BsStarFill,
         BsStar } from 'react-icons/bs'
import { MdLocalShipping, MdSecurity, MdPayment, MdLocalOffer,
         MdNewReleases, MdTrendingUp } from 'react-icons/md'
import { RiShoppingBagLine, RiHeartLine, RiStarFill, RiStarLine,
         RiArrowRightLine } from 'react-icons/ri'

// ─── Sales chart data ────────────────────────────────────────
const salesData = [
  { month: 'Jan', sales: 4200, revenue: 2400, returns: 240 },
  { month: 'Feb', sales: 3800, revenue: 1398, returns: 180 },
  { month: 'Mar', sales: 5100, revenue: 9800, returns: 290 },
  { month: 'Apr', sales: 4700, revenue: 3908, returns: 200 },
  { month: 'May', sales: 5300, revenue: 4800, returns: 310 },
  { month: 'Jun', sales: 6100, revenue: 3800, returns: 350 },
  { month: 'Jul', sales: 5800, revenue: 4300, returns: 280 },
  { month: 'Aug', sales: 7200, revenue: 5800, returns: 420 },
  { month: 'Sep', sales: 6600, revenue: 5100, returns: 380 },
  { month: 'Oct', sales: 8100, revenue: 7200, returns: 460 },
  { month: 'Nov', sales: 9400, revenue: 8900, returns: 520 },
  { month: 'Dec', sales: 11200, revenue: 10400, returns: 600 },
]

const categoryData = [
  { name: 'Electronics', value: 400, fill: '#8884d8' },
  { name: 'Clothing',    value: 300, fill: '#82ca9d' },
  { name: 'Accessories', value: 300, fill: '#ffc658' },
  { name: 'Footwear',    value: 200, fill: '#ff7f7f' },
]

// ─── Navbar ──────────────────────────────────────────────────
export function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* ❌ BAD: Logo <img> with no width/height — causes CLS as layout shifts when image loads */}
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=100"
            alt="ShopBad logo"
            className="rounded-full object-cover"
            style={{ width: 48, height: 48 }}
          />
          {/* (inline style only to keep it visible — the point is no width/height HTML attrs) */}
          <span className="text-2xl font-bold text-indigo-600" style={{ fontFamily: 'Playfair Display' }}>
            ShopBad
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <a href="#" className="hover:text-indigo-600 flex items-center gap-1"><AiFillHome /> Home</a>
          <a href="#" className="hover:text-indigo-600 flex items-center gap-1"><MdLocalOffer /> Deals</a>
          <a href="#" className="hover:text-indigo-600 flex items-center gap-1"><MdNewReleases /> New In</a>
          <a href="#" className="hover:text-indigo-600 flex items-center gap-1"><BsGlobe /> Brands</a>
        </div>

        <div className="flex items-center gap-4 text-gray-600">
          <button className="hover:text-indigo-600"><FiSearch size={22} /></button>
          <button className="hover:text-indigo-600 relative">
            <FiShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
          </button>
          <button className="hover:text-indigo-600"><BsBell size={22} /></button>
          <button className="hover:text-indigo-600"><FiUser size={22} /></button>
        </div>
      </div>
    </nav>
  )
}

// ─── Product card ─────────────────────────────────────────────
interface Product {
  id: number
  name: string
  price: number
  rating: number
  reviews: number
  image: string
  badge?: string
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100"
    >
      <div className="relative overflow-hidden bg-gray-50">
        {/* ❌ BAD: <img> with no width/height — causes layout shift on load;
                   full-res 1600px image loaded for a ~300px card thumbnail */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full object-cover"
          // ❌ BAD: No loading="lazy" — all 8 product images load immediately on page open
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        <button className="absolute top-3 right-3 bg-white rounded-full p-2 shadow hover:text-red-500 transition-colors">
          <FiHeart size={18} />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-indigo-500 font-semibold uppercase tracking-wide mb-1">Premium</p>
        <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2">{product.name}</h3>

        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            i < Math.floor(product.rating)
              ? <AiFillStar key={i} className="text-yellow-400" size={14} />
              : <RiStarLine key={i} className="text-gray-300" size={14} />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
            <span className="text-sm text-gray-400 line-through ml-2">${(product.price * 1.3).toFixed(2)}</span>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-3 py-2 text-sm flex items-center gap-1 transition-colors">
            <BsCart3 size={14} /> Add
          </button>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Chart section ────────────────────────────────────────────
export function ChartSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-indigo-500 font-semibold uppercase tracking-widest text-sm">Analytics</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2" style={{ fontFamily: 'Playfair Display' }}>
            Sales Performance
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            {/* ❌ BAD: moment() called directly in JSX on every render — no memoisation */}
            Live data as of {moment().format('MMMM Do, YYYY [at] h:mm A')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Revenue line chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <MdTrendingUp className="text-indigo-500" /> Monthly Revenue
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#colorRevenue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Sales bar chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <RiShoppingBagLine className="text-green-500" /> Units Sold
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <ComposedChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="sales" fill="#82ca9d" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="returns" stroke="#ff7f7f" strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Category pie chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <MdLocalOffer className="text-yellow-500" /> Revenue by Category
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" outerRadius={90}
                     dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Scatter chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <BsShieldCheck className="text-purple-500" /> Sales vs Returns
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <ScatterChart>
                <CartesianGrid stroke="#f0f0f0" />
                <XAxis dataKey="sales" name="Sales" tick={{ fontSize: 12 }} />
                <YAxis dataKey="returns" name="Returns" tick={{ fontSize: 12 }} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter data={salesData} fill="#8884d8" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Testimonial card ─────────────────────────────────────────
interface Testimonial {
  name: string
  role: string
  text: string
  rating: number
  avatar: string
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
    >
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          i < t.rating
            ? <BsStarFill key={i} className="text-yellow-400" size={16} />
            : <BsStar key={i} className="text-gray-300" size={16} />
        ))}
      </div>
      <p className="text-gray-600 italic mb-4 leading-relaxed">"{t.text}"</p>
      <div className="flex items-center gap-3">
        {/* ❌ BAD: Avatar <img> with no width/height — CLS every time this card renders */}
        <img
          src={t.avatar}
          alt={t.name}
          className="w-12 h-12 rounded-full object-cover"
          // ❌ BAD: No loading="lazy"
        />
        <div>
          <p className="font-semibold text-gray-800">{t.name}</p>
          <p className="text-sm text-gray-500">{t.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Trust badges ─────────────────────────────────────────────
export function TrustBadges() {
  const badges = [
    { icon: <MdLocalShipping size={28} />, label: 'Free Shipping', sub: 'On orders over $50' },
    { icon: <FiRefreshCw size={28} />,     label: '30-Day Returns', sub: 'Hassle-free returns' },
    { icon: <BsShieldCheck size={28} />,   label: 'Secure Payment', sub: '256-bit SSL encryption' },
    { icon: <FiGift size={28} />,          label: 'Gift Wrapping', sub: 'Available at checkout' },
  ]
  return (
    <div className="bg-indigo-600 py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
        {badges.map((b) => (
          <div key={b.label} className="flex items-center gap-3 text-white">
            <div className="opacity-80">{b.icon}</div>
            <div>
              <p className="font-semibold">{b.label}</p>
              <p className="text-xs opacity-75">{b.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Footer ───────────────────────────────────────────────────
export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div>
          <h4 className="text-white font-bold text-xl mb-4" style={{ fontFamily: 'Playfair Display' }}>ShopBad</h4>
          <p className="text-sm leading-relaxed">Your one-stop shop for premium products at unbeatable prices.</p>
          <div className="flex gap-3 mt-4">
            <button className="hover:text-white"><BsGlobe size={20} /></button>
            <button className="hover:text-white"><AiOutlineMail size={20} /></button>
            <button className="hover:text-white"><AiOutlinePhone size={20} /></button>
          </div>
        </div>
        {[
          { title: 'Shop', links: ['All Products', 'New Arrivals', 'Best Sellers', 'Sale'] },
          { title: 'Help', links: ['FAQ', 'Shipping Info', 'Returns', 'Contact Us'] },
          { title: 'Company', links: ['About Us', 'Blog', 'Careers', 'Press'] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-white font-semibold mb-4">{col.title}</h4>
            <ul className="space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l}><a href="#" className="hover:text-white flex items-center gap-1"><FiChevronRight size={12} />{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto px-4 border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-sm">
        {/* ❌ BAD: moment() called directly in JSX on every render — recomputes on every re-render */}
        <p>© {moment().format('YYYY')} ShopBad, Inc. All rights reserved.</p>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <BsCreditCard size={28} className="text-gray-500" />
          <MdPayment size={28} className="text-gray-500" />
          <MdSecurity size={20} className="text-gray-500" />
          <span className="text-xs">Secured by SSL</span>
        </div>
      </div>
    </footer>
  )
}
