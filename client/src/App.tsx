
import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  MapPin,
  ArrowRight,
  ShoppingBasket,
  ShieldCheck,
  TrendingUp,
  Menu,
  X,
  Plus,
  Leaf,
  ChevronDown,
} from 'lucide-react'

const API_URL = 'http://localhost:5001/api'

type Category = {
  id: string
  name: string
  slug: string
}

type Product = {
  id: string
  name: string
  slug: string
  unit: string
  category: Category
}

const productEmojis: Record<string, string> = {
  tomatoes: '🍅',
  onions: '🧅',
  potatoes: '🥔',
  bananas: '🍌',
  avocados: '🥑',
  teff: '🌾',
  wheat: '🌾',
  'cooking-oil': '🫗',
}

function App() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All products')
  const [city, setCity] = useState('Adama')
  const [menuOpen, setMenuOpen] = useState(false)

  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load products and categories from the backend
  useEffect(() => {
    const loadMarketData = async () => {
      try {
        setLoading(true)
        setError('')

        const [productsResponse, categoriesResponse] = await Promise.all([
          fetch(`${API_URL}/products`),
          fetch(`${API_URL}/categories`),
        ])

        if (!productsResponse.ok || !categoriesResponse.ok) {
          throw new Error('Unable to load market data. Please try again.')
        }

        const productsData = await productsResponse.json()
        const categoriesData = await categoriesResponse.json()

        setProducts(productsData.products || [])
        setCategories(categoriesData.categories || [])
      } catch (err) {
        console.error('Market data error:', err)
        setError(
          'Could not connect to Mela. Please check that the backend server is running.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadMarketData()
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesCategory =
        selectedCategory === 'All products' ||
        product.category.name === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [products, search, selectedCategory])

  const popularProducts = products.slice(0, 4)

  return (
    <div className="min-h-screen bg-[#faf9f4] text-[#18372b]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#e9e9df] bg-[#faf9f4]/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#194b35] text-xl text-white">
              <Leaf size={23} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">
                mela<span className="text-[#d28a36]">.</span>
              </h1>
              <p className="-mt-1 text-[10px] font-medium tracking-widest text-[#78867d]">
                ETHIOPIA MARKET TRACKER
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold text-[#52645a] md:flex">
            <a href="#products" className="transition hover:text-[#194b35]">
              Explore prices
            </a>
            <a href="#how-it-works" className="transition hover:text-[#194b35]">
              How it works
            </a>
            <a href="#about" className="transition hover:text-[#194b35]">
              About Mela
            </a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-xl px-4 py-2.5 text-sm font-bold text-[#194b35] hover:bg-[#edf1e9]">
              Sign in
            </button>
            <button className="flex items-center gap-2 rounded-xl bg-[#194b35] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#103b29]">
              <Plus size={17} />
              Submit a price
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 hover:bg-[#edf1e9] md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#e9e9df] bg-[#faf9f4] p-5 md:hidden">
            <div className="flex flex-col gap-4 font-semibold">
              <a href="#products" onClick={() => setMenuOpen(false)}>
                Explore prices
              </a>
              <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
                How it works
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About Mela
              </a>
              <button className="rounded-xl bg-[#194b35] p-3 text-white">
                Sign in
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#194b35]">
          <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
          <div className="absolute -right-16 -top-24 h-[360px] w-[360px] rounded-full border border-white/10" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-[#dce9d8]">
                <span className="h-2 w-2 rounded-full bg-[#e6b35c]" />
                Community-powered price information
              </div>

              <h2 className="max-w-xl text-5xl font-extrabold leading-[1.12] tracking-tight text-white md:text-6xl">
                Know your market.
                <span className="block text-[#e6b35c]">Make smarter</span>
                shopping choices.
              </h2>

              <p className="mt-7 max-w-lg text-base leading-8 text-[#d2e0d5] md:text-lg">
                Compare everyday product prices across Ethiopian markets.
                Share what you find and help your community shop smarter.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#e6b35c] px-6 py-4 font-bold text-[#18372b] transition hover:bg-[#f0c779]"
                >
                  Explore products <ArrowRight size={18} />
                </a>
                <a
                  href="#how-it-works"
                  className="rounded-xl border border-white/30 px-6 py-4 font-bold text-white transition hover:bg-white/10"
                >
                  How it works
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#d2e0d5]">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-[#e6b35c]" />
                  Community-driven
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={18} className="text-[#e6b35c]" />
                  Local markets
                </span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white/20 bg-white p-5 shadow-2xl shadow-black/20 sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#839087]">
                      Your local market
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold">
                      Discover products
                    </h3>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3e9] text-[#194b35]">
                    <ShoppingBasket size={23} />
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-[#e8eae2] bg-[#faf9f4] p-3">
                  <div className="flex items-center gap-3">
                    <Search className="text-[#829087]" size={19} />
                    <span className="text-sm text-[#829087]">
                      What do you need today?
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <p className="font-bold">Popular products</p>
                  <span className="text-xs text-[#829087]">From our catalog</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {popularProducts.map((product) => (
                    <div key={product.id} className="rounded-xl bg-[#f5f5ee] p-3">
                      <div className="flex h-16 items-center justify-center text-4xl">
                        {productEmojis[product.slug] || '🛒'}
                      </div>
                      <p className="mt-2 text-sm font-bold">{product.name}</p>
                      <p className="mt-1 text-xs text-[#829087]">
                        Price reports coming soon
                      </p>
                    </div>
                  ))}

                  {!loading && products.length === 0 && (
                    <p className="col-span-2 py-5 text-center text-sm text-[#829087]">
                      Products will appear here.
                    </p>
                  )}

                  {loading && (
                    <p className="col-span-2 py-5 text-center text-sm text-[#829087]">
                      Loading products...
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#edf3e9] p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#194b35]">
                    <TrendingUp size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#194b35]">
                      Better shopping decisions
                    </p>
                    <p className="text-xs text-[#718276]">
                      Powered by local communities
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-xl sm:flex">
                <ShieldCheck className="text-[#31825a]" size={20} />
                <span className="text-xs font-bold">Transparency matters</span>
              </div>
            </div>
          </div>
        </section>

        {/* Search */}
        <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 lg:px-8">
          <div className="rounded-2xl border border-[#e9e9df] bg-white p-5 shadow-lg shadow-[#18372b]/5 md:p-7">
            <div className="grid gap-4 md:grid-cols-[1fr_220px_auto]">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#77857c]">
                  Search for a product
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-[#e5e8df] bg-[#faf9f4] px-4 py-3.5">
                  <Search size={19} className="text-[#839087]" />
                  <input
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      document.getElementById('products')?.scrollIntoView({
                        behavior: 'smooth',
                      })
                    }}
                    placeholder="Try tomatoes, onions, teff..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#a3aaa3]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#77857c]">
                  Select your city
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-[#e5e8df] bg-[#faf9f4] px-4 py-3.5">
                  <MapPin size={19} className="text-[#194b35]" />
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold outline-none"
                  >
                    <option>Adama</option>
                    <option>Addis Ababa</option>
                    <option>Hawassa</option>
                    <option>Bahir Dar</option>
                    <option>Dire Dawa</option>
                    <option>Jimma</option>
                  </select>
                  <ChevronDown size={15} className="text-[#839087]" />
                </div>
              </div>

              <div className="flex items-end">
                <a
                  href="#products"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#194b35] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#103b29] md:w-auto"
                >
                  Find prices <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section
          id="products"
          className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#b47b36]">
                Explore the market
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                Everyday essentials
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#718078]">
                Explore products and discover community price reports in {city}.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#718078]">
              <MapPin size={17} /> {city}, Ethiopia
            </div>
          </div>

          {/* API error */}
          {error && (
            <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              {error}
              <button
                onClick={() => window.location.reload()}
                className="ml-2 font-bold underline"
              >
                Retry
              </button>
            </div>
          )}

          {/* Category filters */}
          <div className="mt-8 flex gap-2 overflow-x-auto pb-3">
            {['All products', ...categories.map((category) => category.name)].map(
              (category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap rounded-full px-5 py-3 text-sm font-bold transition ${
                    selectedCategory === category
                      ? 'bg-[#194b35] text-white'
                      : 'border border-[#e4e6dc] bg-white text-[#647268] hover:border-[#194b35]'
                  }`}
                >
                  {category}
                </button>
              ),
            )}
          </div>

          {/* Loading */}
          {loading && (
            <div className="mt-6 rounded-2xl border border-[#e9e9df] bg-white p-12 text-center">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#e5e9df] border-t-[#194b35]" />
              <p className="mt-4 text-sm font-semibold text-[#718078]">
                Loading products from Mela...
              </p>
            </div>
          )}

          {/* Product cards */}
          {!loading && !error && (
            <>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group rounded-2xl border border-[#e9e9df] bg-white p-5 transition hover:-translate-y-1 hover:border-[#c6d5c8] hover:shadow-xl hover:shadow-[#18372b]/5"
                  >
                    <div className="flex h-36 items-center justify-center rounded-xl bg-[#f5f5ee] text-6xl transition group-hover:bg-[#edf3e9]">
                      {productEmojis[product.slug] || '🛒'}
                    </div>

                    <div className="mt-5">
                      <span className="rounded-full bg-[#edf3e9] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#427052]">
                        {product.category.name}
                      </span>
                      <h3 className="mt-3 text-lg font-extrabold">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#839087]">
                        1 {product.unit}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#eff0e9] pt-4">
                      <p className="text-sm font-semibold text-[#718078]">
                        No verified reports yet
                      </p>
                      <p className="mt-1 text-xs text-[#a0aaa1]">
                        Be the first to contribute.
                      </p>
                      <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[#dce5dc] py-3 text-xs font-bold text-[#194b35] transition hover:bg-[#edf3e9]">
                        <Plus size={15} /> Submit a price
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#d9ded4] bg-white p-12 text-center">
                  <Search className="mx-auto text-[#829087]" size={32} />
                  <h3 className="mt-4 text-lg font-bold">No products found</h3>
                  <p className="mt-2 text-sm text-[#839087]">
                    Try another search or select a different category.
                  </p>
                  <button
                    onClick={() => {
                      setSearch('')
                      setSelectedCategory('All products')
                    }}
                    className="mt-5 font-bold text-[#194b35] underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-[#f0f1e9] py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#b47b36]">
                Simple and transparent
              </p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Better markets start with us.
              </h2>
              <p className="mt-4 leading-7 text-[#718078]">
                Mela brings communities together to make everyday market
                information easier to access.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  number: '01',
                  icon: <Search size={24} />,
                  title: 'Discover',
                  description:
                    'Find everyday products and explore available price reports in your city.',
                },
                {
                  number: '02',
                  icon: <TrendingUp size={24} />,
                  title: 'Compare',
                  description:
                    'Compare reported prices from different local markets.',
                },
                {
                  number: '03',
                  icon: <ShoppingBasket size={24} />,
                  title: 'Contribute',
                  description:
                    'Share prices you observe and help other households make informed decisions.',
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-[#e3e5da] bg-white p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf3e9] text-[#194b35]">
                      {item.icon}
                    </div>
                    <span className="text-3xl font-black text-[#e5e9df]">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#718078]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community CTA */}
        <section
          id="about"
          className="mx-auto max-w-7xl px-5 py-20 lg:px-8"
        >
          <div className="overflow-hidden rounded-3xl bg-[#194b35] px-7 py-12 md:px-14 md:py-16">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e6b35c]">
                  Your community. Your market.
                </p>
                <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-white md:text-4xl">
                  Every price shared can help someone shop smarter.
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-[#d2e0d5]">
                  Join a community working together to make local market
                  information more accessible and transparent.
                </p>
              </div>
              <button className="flex items-center justify-center gap-2 rounded-xl bg-[#e6b35c] px-6 py-4 font-bold text-[#18372b] transition hover:bg-[#f0c779]">
                Join the community <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e9e9df] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-5 py-9 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold">
              mela<span className="text-[#d28a36]">.</span>
            </h2>
            <p className="mt-1 text-xs text-[#839087]">
              Making market information accessible to everyone.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-semibold text-[#718078]">
            <a href="#products" className="hover:text-[#194b35]">
              Explore
            </a>
            <a href="#how-it-works" className="hover:text-[#194b35]">
              How it works
            </a>
            <a href="#about" className="hover:text-[#194b35]">
              About
            </a>
          </div>
          <p className="text-xs text-[#9aa39b]">
            © 2026 Mela Ethiopia. Built for communities.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
