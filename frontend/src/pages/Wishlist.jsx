import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Wishlist = ({ wishlist, onRemoveFromWishlist, onAddToCart }) => {
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-24 w-24 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-6">Save your favorite products here!</p>
          <Button onClick={() => navigate('/')} className="bg-orange-600 hover:bg-orange-700">
            Start Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          <p className="text-gray-600">{wishlist.length} items</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <Card key={item.id} className="relative overflow-hidden hover:shadow-lg transition-shadow">
              <button
                onClick={() => onRemoveFromWishlist(item.id)}
                className="absolute top-2 right-2 z-10 bg-white rounded-full p-2 shadow-md hover:bg-red-50 transition-colors"
              >
                <X className="h-4 w-4 text-red-600" />
              </button>
              
              <div
                onClick={() => navigate(`/product/${item.id}`)}
                className="cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
              </div>
              
              <CardContent className="p-4">
                <p className="text-xs text-gray-500 mb-1">{item.brand}</p>
                <h3 className="font-semibold text-sm mb-2 line-clamp-2">{item.name}</h3>
                <p className="text-lg font-bold text-orange-600 mb-3">
                  ₹{item.price.toLocaleString('en-IN')}
                </p>
                <Button
                  onClick={() => {
                    onAddToCart(item);
                    onRemoveFromWishlist(item.id);
                  }}
                  className="w-full bg-orange-600 hover:bg-orange-700"
                  disabled={!item.inStock}
                >
                  {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;