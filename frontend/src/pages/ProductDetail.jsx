import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Truck, Shield, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { getProductById } from '../mock';
import { useToast } from '../hooks/use-toast';

const ProductDetail = ({ onAddToCart, onAddToWishlist }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  useEffect(() => {
    const productData = getProductById(id);
    if (productData) {
      setProduct(productData);
    } else {
      navigate('/404');
    }
  }, [id, navigate]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const discount = product.regularPrice
    ? Math.round(((product.regularPrice - product.price) / product.regularPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    onAddToCart({ ...product, quantity });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-600 mb-6">
          <button onClick={() => navigate('/')} className="hover:text-orange-600">Home</button>
          <span className="mx-2">/</span>
          <button onClick={() => navigate(`/category/${product.category}`)} className="hover:text-orange-600">
            {product.category}
          </button>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto rounded-lg"
              />
              {discount > 0 && (
                <Badge className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 text-lg">
                  {discount}% OFF
                </Badge>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-gray-600 mb-2">{product.brand}</p>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
              {product.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-gray-600">({product.rating})</span>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="border-t border-b py-4">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-4xl font-bold text-gray-900">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.regularPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    ₹{product.regularPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              {discount > 0 && (
                <p className="text-green-600 font-semibold">You save ₹{(product.regularPrice - product.price).toLocaleString('en-IN')}</p>
              )}
            </div>

            {/* Specifications */}
            {(product.ram || product.storage || product.color || product.specs) && (
              <div>
                <h3 className="font-semibold mb-3">Specifications</h3>
                <div className="space-y-2 text-sm">
                  {product.ram && (
                    <div className="flex">
                      <span className="text-gray-600 w-32">RAM:</span>
                      <span className="font-medium">{product.ram}</span>
                    </div>
                  )}
                  {product.storage && (
                    <div className="flex">
                      <span className="text-gray-600 w-32">Storage:</span>
                      <span className="font-medium">{product.storage}</span>
                    </div>
                  )}
                  {product.color && (
                    <div className="flex">
                      <span className="text-gray-600 w-32">Color:</span>
                      <span className="font-medium">{product.color}</span>
                    </div>
                  )}
                  {product.specs && (
                    <div className="flex">
                      <span className="text-gray-600 w-32">Details:</span>
                      <span className="font-medium">{product.specs}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="font-semibold mb-2 block">Quantity</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-6 text-lg"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={() => onAddToWishlist(product)}
                variant="outline"
                size="icon"
                className="py-6 px-6 hover:text-orange-600 hover:border-orange-600"
              >
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {!product.inStock && (
              <p className="text-red-600 font-semibold">Currently out of stock</p>
            )}

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <Truck className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="font-semibold text-sm">30-Min Delivery</p>
                    <p className="text-xs text-gray-600">From nearest store</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <RefreshCw className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="font-semibold text-sm">7 Days Return</p>
                    <p className="text-xs text-gray-600">Easy returns</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <Shield className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="font-semibold text-sm">Warranty</p>
                    <p className="text-xs text-gray-600">Brand warranty</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;