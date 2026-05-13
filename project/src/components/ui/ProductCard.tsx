import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import Button from './Button';

export type ProductType = {
  _id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  category: string;
  isNew?: boolean;
};

type ProductCardProps = {
  product: ProductType;
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    _id,
    name,
    price,
    originalPrice,
    discount,
    image,
    isNew,
  } = product;

  const hasDiscount = !!originalPrice && originalPrice > price;

  return (
    <div className="product-card group">
      <div className="relative overflow-hidden">
        <Link to={`/product/${_id}`}>
          <img
            src={image}
            alt={name}
            className="product-card-img"
          />
        </Link>
        
        {isNew && (
          <div className="absolute top-2 left-2 bg-primary-900 text-white text-xs uppercase tracking-wide px-2 py-1 rounded-sm">
            New
          </div>
        )}
        
        {hasDiscount && (
          <div className="absolute top-2 right-2 bg-accent-600 text-white text-xs uppercase tracking-wide px-2 py-1 rounded-sm">
            {discount ? `-${discount}%` : 'Sale'}
          </div>
        )}
        
        <div className="absolute inset-0 bg-black bg-opacity-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:bg-opacity-20 group-hover:opacity-100">
          <Link to={`/product/${_id}`}>
            <Button variant="accent" size="sm">
              Quick View
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="p-4">
        <Link to={`/product/${_id}`}>
          <h3 className="mb-1 text-lg font-medium text-primary-900 line-clamp-1 hover:text-accent-600 transition-colors">
            {name}
          </h3>
        </Link>
        
        <div className="flex items-end mb-2">
          <span className="text-lg font-bold text-primary-900">
            ${price.toFixed(2)}
          </span>
          
          {hasDiscount && (
            <span className="ml-2 text-sm text-gray-500 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        
        <Link to={`/product/${_id}`} className="btn-primary flex w-full items-center justify-center gap-1.5">
          <ShoppingCart size={16} />
          <span>View Product</span>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;