import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, Filter, X, ArrowUpDown } from 'lucide-react';
import ProductCard, { ProductType } from '../components/ui/ProductCard';
import Button from '../components/ui/Button';

const ProductListing: React.FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  // This would normally come from an API
  const allProducts: ProductType[] = [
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
    },
    {
      _id: '5',
      name: 'Adidas Training Jersey',
      price: 59.99,
      image: 'https://images.pexels.com/photos/6311642/pexels-photo-6311642.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'clothing'
    },
    {
      _id: '6',
      name: 'Adidas Training Pants',
      price: 49.99,
      originalPrice: 69.99,
      discount: 29,
      image: 'https://images.pexels.com/photos/6823164/pexels-photo-6823164.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'clothing'
    },
    {
      _id: '7',
      name: 'Adidas Soccer Ball',
      price: 29.99,
      image: 'https://images.pexels.com/photos/3448250/pexels-photo-3448250.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'equipment'
    },
    {
      _id: '8',
      name: 'Adidas Shin Guards',
      price: 19.99,
      image: 'https://images.pexels.com/photos/8224728/pexels-photo-8224728.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'equipment',
      isNew: true
    }
  ];

  const [filters, setFilters] = useState({
    category: queryParams.get('category') || 'all',
    priceRange: 'all',
    sortBy: 'newest'
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [products, setProducts] = useState<ProductType[]>(allProducts);

  // Apply filters and sorting when they change
  useEffect(() => {
    let filteredProducts = [...allProducts];
    
    // Apply category filter
    if (filters.category !== 'all') {
      filteredProducts = filteredProducts.filter(
        product => product.category === filters.category
      );
    }
    
    // Apply price filter
    if (filters.priceRange !== 'all') {
      switch (filters.priceRange) {
        case 'under100':
          filteredProducts = filteredProducts.filter(product => product.price < 100);
          break;
        case '100-200':
          filteredProducts = filteredProducts.filter(
            product => product.price >= 100 && product.price <= 200
          );
          break;
        case 'over200':
          filteredProducts = filteredProducts.filter(product => product.price > 200);
          break;
      }
    }
    
    // Apply sorting
    switch (filters.sortBy) {
      case 'priceAsc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'priceDesc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        // This would normally be based on a date field
        // For now, we'll just use the default order
        break;
    }
    
    setProducts(filteredProducts);
  }, [filters]);

  // Handle filter changes
  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      category: 'all',
      priceRange: 'all',
      sortBy: 'newest'
    });
  };

  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="bg-primary-900 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white mb-4">Adidas Football Collection</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Discover our range of Adidas football boots and equipment, designed for players at every level.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Mobile filter dialog */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div className="fixed inset-0 bg-black bg-opacity-25" onClick={() => setMobileFiltersOpen(false)}></div>
            
            <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white py-4 pb-6 shadow-xl">
              <div className="flex items-center justify-between px-4">
                <h2 className="text-lg font-medium text-primary-900">Filters</h2>
                <button
                  type="button"
                  className="p-2 text-gray-400 hover:text-gray-500"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-4 border-t border-gray-200">
                <div className="px-4 py-6">
                  <h3 className="font-medium text-primary-900">Category</h3>
                  <div className="mt-4 space-y-2">
                    {['all', 'boots', 'clothing', 'equipment'].map((category) => (
                      <div key={category} className="flex items-center">
                        <input
                          id={`category-${category}`}
                          name="category"
                          value={category}
                          type="radio"
                          checked={filters.category === category}
                          onChange={() => handleFilterChange('category', category)}
                          className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300"
                        />
                        <label
                          htmlFor={`category-${category}`}
                          className="ml-3 text-sm text-gray-600 capitalize"
                        >
                          {category === 'all' ? 'All Categories' : category}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-4 py-6 border-t border-gray-200">
                  <h3 className="font-medium text-primary-900">Price</h3>
                  <div className="mt-4 space-y-2">
                    {[
                      { id: 'all', name: 'All Prices' },
                      { id: 'under100', name: 'Under $100' },
                      { id: '100-200', name: '$100 - $200' },
                      { id: 'over200', name: 'Over $200' }
                    ].map((price) => (
                      <div key={price.id} className="flex items-center">
                        <input
                          id={`price-${price.id}`}
                          name="price"
                          value={price.id}
                          type="radio"
                          checked={filters.priceRange === price.id}
                          onChange={() => handleFilterChange('priceRange', price.id)}
                          className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300"
                        />
                        <label
                          htmlFor={`price-${price.id}`}
                          className="ml-3 text-sm text-gray-600"
                        >
                          {price.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-4 py-6">
                  <Button
                    variant="secondary"
                    fullWidth
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <Button
              variant="secondary"
              size="sm"
              className="flex lg:hidden mr-2"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <Filter size={16} className="mr-2" />
              Filters
            </Button>
            <span className="text-gray-500">
              Showing {products.length} results
            </span>
          </div>

          <div className="flex items-center">
            <span className="mr-2 text-gray-700 hidden sm:inline-block">Sort by:</span>
            <div className="relative">
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="newest">Newest</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <ArrowUpDown size={16} className="text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-4 lg:gap-x-8">
          {/* Desktop filters */}
          <div className="hidden lg:block">
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-medium text-primary-900">Category</h3>
                <ul className="mt-4 space-y-3">
                  {['all', 'boots', 'clothing', 'equipment'].map((category) => (
                    <li key={category} className="flex items-center">
                      <input
                        id={`desktop-category-${category}`}
                        name="category"
                        value={category}
                        type="radio"
                        checked={filters.category === category}
                        onChange={() => handleFilterChange('category', category)}
                        className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300"
                      />
                      <label
                        htmlFor={`desktop-category-${category}`}
                        className="ml-3 text-sm text-gray-600 capitalize"
                      >
                        {category === 'all' ? 'All Categories' : category}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-medium text-primary-900">Price</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    { id: 'all', name: 'All Prices' },
                    { id: 'under100', name: 'Under $100' },
                    { id: '100-200', name: '$100 - $200' },
                    { id: 'over200', name: 'Over $200' }
                  ].map((price) => (
                    <li key={price.id} className="flex items-center">
                      <input
                        id={`desktop-price-${price.id}`}
                        name="price"
                        value={price.id}
                        type="radio"
                        checked={filters.priceRange === price.id}
                        onChange={() => handleFilterChange('priceRange', price.id)}
                        className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300"
                      />
                      <label
                        htmlFor={`desktop-price-${price.id}`}
                        className="ml-3 text-sm text-gray-600"
                      >
                        {price.name}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <Button
                  variant="secondary"
                  onClick={clearFilters}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </div>

          {/* Product grid */}
          <div className="mt-6 lg:col-span-3 lg:mt-0">
            {products.length === 0 ? (
              <div className="text-center py-12">
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your filters or search term.</p>
                <Button
                  variant="secondary"
                  className="mt-4"
                  onClick={clearFilters}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-y-8 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;