import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getProducts } from '../services/productService'
import ProductCard from '../components/product/ProductCard'

function Home() {
  const { data: products, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  const featuredProducts = products?.filter(
    (product) => product.featured
  ).slice(0, 4) || []

  const categories = [
    'Cleanser',
    'Serum',
    'Moisturizer',
    'Sunscreen',
  ]

  return (
    <main className="bg-[#F8F5F0]">



      <section className="bg-[#F8F5F0]">
        {/* Desktop Hero */}
        <div className="relative hidden overflow-hidden md:block">
          <img
            src="/public/images/glowe-hero.png"
            alt="GLOWÉ luxury skincare collection"
            className="h-[560px] w-full object-cover object-center scale-x-[1.12] origin-left lg:h-[650px]"
          />

          {/* Soft overlay for readable text */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F5F0]/80 via-[#F8F5F0]/30 to-transparent" />

          {/* Hero Content */}
          <div className="absolute inset-y-0 left-0 flex items-center px-10 lg:px-20">
            <div className="max-w-sm">
              <p className="mb-6 text-xs font-medium uppercase tracking-[0.35em] text-[#8A7565]">
                THE GLOWÉ SKINCARE COLLECTION
              </p>

              <h1 className="font-serif text-5xl leading-tight text-[#292725] lg:text-6xl">
                A Ritual of
                <br />
                <span className="italic text-[#8A7565]">
                  Pure Radiance.
                </span>
              </h1>

              <p className="mt-6 max-w-xs text-sm leading-7 text-[#655B53]">
                Thoughtfully crafted essentials for skin
                that feels nourished, balanced and beautiful.
              </p>

              <Link
                to="/products"
                className="mt-8 inline-block bg-[#292725] px-9 py-4 text-xs tracking-[0.2em] text-white transition duration-300 hover:bg-[#8A7565]"
              >
                SHOP THE COLLECTION
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="md:hidden">
          <img
            src="/images/glowe-hero.webp"
            alt="GLOWÉ luxury skincare collection"
            className="h-[300px] w-full object-cover object-left"
          />

          <div className="px-6 py-12 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#8A7565]">
              THE GLOWÉ SKINCARE COLLECTION
            </p>

            <h1 className="mt-5 font-serif text-4xl leading-tight text-[#292725]">
              A Ritual of
              <br />
              <span className="italic text-[#8A7565]">
                Pure Radiance.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-[#655B53]">
              Thoughtfully crafted essentials for skin
              that feels nourished, balanced and beautiful.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-block bg-[#292725] px-8 py-4 text-xs tracking-[0.2em] text-white"
            >
              SHOP THE COLLECTION
            </Link>
          </div>
        </div>
      </section>




<section className="bg-[#F8F5F0] px-6 py-20 md:px-16 lg:py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-12 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-[#8A7565]">
        YOUR DAILY ESSENTIALS
      </p>

      <h2 className="mt-4 font-serif text-4xl text-[#292725] md:text-5xl">
        Find Your Ritual
      </h2>

      <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#8A7565]">
        Discover the essentials that make your everyday
        skincare routine a little more special.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

      {categories.map((category, index) => {
        const categoryImages = [
          "/public/images/Clear Balance Gel Cleanser.png",
          "/public/images/Hyaluronic Dew Serum .png",
          "/public/images/Water Cream Moisturizer.png",
          "/public/images/Matte Finish Sunscreen SPF 50.png",
        ]

        return (
          <Link
            key={category}
            to={`/products?category=${encodeURIComponent(category)}`}
            className="group relative block h-[340px] overflow-hidden bg-[#E8DFD5]"
          >
            <img
              src={categoryImages[index]}
              alt={category}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-white/75">
                  0{index + 1} / GLOWÉ
                </p>

                <h3 className="font-serif text-2xl text-white">
                  {category}
                </h3>
              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-white transition duration-300 group-hover:bg-white group-hover:text-[#292725]">
                ↗
              </span>
            </div>
          </Link>
        )
      })}

    </div>
  </div>
</section>


    
      <section className="bg-[#F8F5F0] px-6 py-20 md:px-16 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col items-center text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#8A7565]">
            CURATED FOR YOUR SKIN
          </p>

          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#8A7565]">
              CURATED FOR YOUR SKIN
            </p>

            <h2 className="mt-4 font-serif text-4xl text-[#292725] md:text-5xl">
              The GLOWÉ Edit
            </h2>
          </div>

          <p className="mt-4 max-w-md text-sm leading-7 text-[#8A7565]">
            Meet the everyday essentials your skin will love.
            Thoughtful formulas, timeless care.
          </p>
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/products"
            className="inline-block border border-[#292725] px-10 py-4 text-xs tracking-[0.2em] text-[#292725] transition duration-300 hover:bg-[#292725] hover:text-white"
          >
            EXPLORE ALL PRODUCTS
          </Link>
        </div>
        </div>

        {isLoading && (
          <p className="mt-8 text-center">Loading products...</p>
        )}

        {isError && (
          <p className="mt-8 text-center text-red-600">
            Failed to load products.
          </p>
        )}

        {!isLoading && !isError && (
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (

                <ProductCard product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-white px-6 py-16 text-center md:px-16">
        <p className="text-sm uppercase tracking-[0.25em] text-[#8A7565]">
          The GLOWÉ Difference
        </p>

        <h2 className="mt-3 text-3xl font-semibold">
          Simple Care. Beautiful Skin.
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-medium">Thoughtful Ingredients</h3>
            <p className="mt-3 text-sm leading-6 text-[#8A7565]">
              Carefully selected ingredients for your daily skincare routine.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium">Everyday Essentials</h3>
            <p className="mt-3 text-sm leading-6 text-[#8A7565]">
              Simple skincare products designed to fit your lifestyle.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium">Your Natural Glow</h3>
            <p className="mt-3 text-sm leading-6 text-[#8A7565]">
              Celebrate your skin with a routine that feels like you.
            </p>
          </div>
        </div>
      </section>
      
      <section className="px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold">
          Your Glow Starts Here.
        </h2>

        <p className="mt-4 text-[#8A7565]">
          Discover skincare essentials made for your everyday routine.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-block bg-[#292725] px-8 py-3 text-sm text-white transition hover:bg-[#8A7565]"
        >
          Shop Now
        </Link>
      </section>

    </main>
  )
}

export default Home
