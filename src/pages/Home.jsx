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

      <section className="grid items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-16 md:py-24">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8A7565]">
            Skincare, Naturally
          </p>

          <h1 className="text-4xl font-semibold leading-tight text-[#292725] md:text-6xl">
            Reveal Your
            <br />
            Natural Glow.
          </h1>

          <p className="mt-6 max-w-md leading-7 text-[#8A7565]">
            Thoughtfully crafted skincare essentials that nourish
            your skin and celebrate your natural beauty.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-block bg-[#292725] px-8 py-3 text-sm text-white transition hover:bg-[#8A7565]"
          >
            Explore Collection
          </Link>
        </div>

        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900"
            alt="Skincare products"
            className="h-[350px] w-full max-w-lg rounded-sm object-cover md:h-[480px]"
          />
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-16">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#8A7565]">
            Find Your Essentials
          </p>
          <h2 className="mt-3 text-3xl font-semibold">
            Shop by Category
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="border border-[#E8DFD5] px-4 py-10 text-center text-lg transition hover:bg-[#F8F5F0]"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

    
      <section className="px-6 py-16 md:px-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[#8A7565]">
              Customer Favorites
            </p>
            <h2 className="mt-3 text-3xl font-semibold">
              Featured Products
            </h2>
          </div>

          <Link
            to="/products"
            className="text-sm underline underline-offset-4"
          >
            View All Products
          </Link>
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
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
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
