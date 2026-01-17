import { ArrowLeft, ShoppingBag, ShoppingCart as CartIcon,Tag } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { CartItem } from '../components/Features';
import { Button, Card, Input } from '../components/UI';
import { useCartStore, useUserStore } from '../store';
import { formatCurrency } from '../utils/formatters';

/**
 * Cart page component that displays the user's shopping cart.
 * Allows users to view items, remove items, apply promo codes, and proceed to checkout.
 */
const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { items, removeFromCart, getCartTotal, clearCart } = useCartStore();
  const { user, enrollInCourse } = useUserStore();
  
  const [promoCode, setPromoCode] = useState('');
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  const total = getCartTotal();
  const discount = appliedPromo ? total * 0.1 : 0; // Mock 10% discount
  const finalTotal = total - discount;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;

    setIsApplyingPromo(true);
    setPromoError('');

    // Mock promo code validation
    setTimeout(() => {
      if (promoCode.toUpperCase() === 'EDUTECH10') {
        setAppliedPromo(promoCode.toUpperCase());
        setPromoCode('');
      } else {
        setPromoError('Invalid promo code');
      }
      setIsApplyingPromo(false);
    }, 1000);
  };

  const handleCheckout = () => {
    if (!user) {
      // In a real app, we'd redirect to login
      // For this mock, we'll just show an alert or assume guest checkout is not allowed
      alert('Please log in to complete your purchase.');
      return;
    }

    // Mock checkout process
    // Enroll the user in all courses in the cart
    items.forEach((course) => {
      enrollInCourse(course.id);
    });

    clearCart();
    navigate('/my-courses', { state: { checkoutSuccess: true } });
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
            <CartIcon size={40} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">
            Looks like you haven&apos;t added any courses to your cart yet. Start browsing our catalog to find your next favorite course!
          </p>
          <Button onClick={() => navigate('/courses')} size="lg" className="w-full sm:w-auto">
            Browse Courses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 lg:py-12">
      <div className="flex items-center gap-2 mb-8">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="text-gray-500">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 flex items-center gap-3">
          <ShoppingBag className="w-6 h-6 lg:w-8 lg:h-8 text-primary" />
          Shopping Cart ({items.length})
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-0 overflow-hidden">
            <div className="divide-y divide-gray-100">
              {items.map((course) => (
                <CartItem
                  key={course.id}
                  course={course}
                  onRemove={removeFromCart}
                  className="px-4 lg:px-6"
                />
              ))}
            </div>
          </Card>

          <div className="flex justify-between items-center">
            <Link to="/courses" className="text-primary hover:underline text-sm font-medium flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Keep Shopping
            </Link>
            <Button variant="ghost" size="sm" onClick={clearCart} className="text-gray-500 hover:text-red-600">
              Clear Cart
            </Button>
          </div>
        </div>

        {/* Cart Summary */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Original Price</span>
                <span>{formatCurrency(total)}</span>
              </div>
              
              {appliedPromo && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    Discount ({appliedPromo})
                  </span>
                  <span>-{formatCurrency(discount)}</span>
                </div>
              )}
              
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-3 border-t">
                <span>Total</span>
                <span>{formatCurrency(finalTotal)}</span>
              </div>

              {discount > 0 && (
                <p className="text-xs text-green-600 font-medium text-right mt-1">
                  You saved {formatCurrency(discount)}!
                </p>
              )}
            </div>

            <Button size="lg" className="w-full mb-4 shadow-lg shadow-primary/20" onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
            
            <p className="text-xs text-gray-500 text-center">
              30-Day Money-Back Guarantee
            </p>
          </Card>

          {/* Promo Code Input */}
          <Card className="p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Apply Promo Code</h3>
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="flex-1">
                <Input
                  placeholder="Enter code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="h-10 text-sm"
                  disabled={isApplyingPromo}
                />
              </div>
              <Button 
                type="submit" 
                variant="outline" 
                size="sm" 
                className="h-10 shrink-0"
                isLoading={isApplyingPromo}
                disabled={!promoCode.trim()}
              >
                Apply
              </Button>
            </form>
            {promoError && <p className="text-xs text-red-500 mt-2">{promoError}</p>}
            {appliedPromo && <p className="text-xs text-green-600 mt-2">Promo code applied successfully!</p>}
            <p className="text-[10px] text-gray-400 mt-3">
              Try code: <span className="font-mono font-bold text-gray-500">EDUTECH10</span>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Cart;
