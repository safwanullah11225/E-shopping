import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star } from 'lucide-react';
import Button from '../components/ui/Button';
import ProductCard, { ProductType } from '../components/ui/ProductCard';

const Home: React.FC = () => {
  // This would normally come from an API
  const featuredProducts: ProductType[] = [
    {
      _id: '1',
      name: 'Adidas Predator Elite FG',
      price: 249.99,
      image: 'https://images.pexels.com/photos/6540980/pexels-photo-6540980.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'boots',
      isNew: true
    },
    {
      _id: '2',
      name: 'Adidas X Speedportal+ FG',
      price: 179.99,
      originalPrice: 219.99,
      discount: 18,
      image: 'https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'boots'
    },
    {
      _id: '3',
      name: 'Adidas Copa Pure+ FG',
      price: 199.99,
      image: 'https://images.pexels.com/photos/5730956/pexels-photo-5730956.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'boots'
    },
    {
      _id: '4',
      name: 'Adidas Gamemode Knit FG',
      price: 129.99,
      originalPrice: 159.99,
      discount: 19,
      image: 'https://images.pexels.com/photos/13591748/pexels-photo-13591748.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'boots'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-r from-primary-900 to-primary-800">
        <div className="absolute inset-0">
          <img 
            src="https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="Hero background" 
            className="h-full w-full object-cover opacity-40"
          />
        </div>
        <div className="relative h-full flex flex-col justify-center container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Precision Engineered <br />
            <span className="text-accent-500">For The Beautiful Game</span>
          </h1>
          <p className="text-xl text-white mb-8 max-w-2xl">
            Discover the latest Adidas football boots and equipment, designed to elevate your performance on any pitch.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/products">
              <Button variant="accent" size="lg">
                Shop Football Boots
              </Button>
            </Link>
            <Link to="/products?category=clothing">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Explore Clothing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop By Category</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-lg group h-80">
              <img
                src="https://images.pexels.com/photos/8224728/pexels-photo-8224728.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Football Boots"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Football Boots</h3>
                <p className="text-white/80 mb-4">Engineered for exceptional performance</p>
                <Link to="/products">
                  <Button variant="accent" size="sm">
                    Shop Now
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-lg group h-80">
              <img
                src="https://images.pexels.com/photos/5586515/pexels-photo-5586515.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Training Wear"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Training Wear</h3>
                <p className="text-white/80 mb-4">Comfort and style for every session</p>
                <Link to="/products?category=clothing">
                  <Button variant="accent" size="sm">
                    Shop Now
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-lg group h-80">
              <img
                src="https://images.pexels.com/photos/3448250/pexels-photo-3448250.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Equipment"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Equipment</h3>
                <p className="text-white/80 mb-4">Everything you need for the game</p>
                <Link to="/products?category=equipment">
                  <Button variant="accent" size="sm">
                    Shop Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <Link
              to="/products"
              className="flex items-center text-primary-900 hover:text-accent-600 transition-colors"
            >
              View all
              <ChevronRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <img
                src="https://images.pexels.com/photos/8224728/pexels-photo-8224728.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="New Collection"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="md:w-1/2 md:pl-12">
              <h2 className="text-3xl font-bold mb-4">The New Predator Collection</h2>
              <p className="text-lg text-gray-700 mb-6">
                Unlock your true potential with the latest Adidas Predator boots, designed for power, precision and control.
              </p>
              <Link to="/products?collection=predator">
                <Button variant="primary" size="lg">
                  Explore the Collection
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex text-accent-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "The Predator Elites are the best boots I've ever owned. Incredible touch and power when striking the ball."
              </p>
              <div className="flex items-center">
                <div className="mr-4 h-12 w-12 overflow-hidden rounded-full bg-gray-200">
                  <img
                    src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Customer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium">Michael T.</p>
                  <p className="text-sm text-gray-500">Verified Buyer</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex text-accent-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Fast delivery and amazing customer service. The X Speedportal boots are a game-changer for me as a winger."
              </p>
              <div className="flex items-center">
                <div className="mr-4 h-12 w-12 overflow-hidden rounded-full bg-gray-200">
                  <img
                    src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Customer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium">Sarah K.</p>
                  <p className="text-sm text-gray-500">Verified Buyer</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex text-accent-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} stroke="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Great quality training wear that lasts. The only reason I'm not giving 5 stars is because sizes run slightly large."
              </p>
              <div className="flex items-center">
                <div className="mr-4 h-12 w-12 overflow-hidden rounded-full bg-gray-200">
                  <img
                    src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Customer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium">James R.</p>
                  <p className="text-sm text-gray-500">Verified Buyer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive offers, early access to new releases, and expert football tips.
          </p>
          
          <form className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow rounded-l-md border-0 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-500 text-primary-900"
            />
            <Button variant="accent" className="rounded-l-none">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;