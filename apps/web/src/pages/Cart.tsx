import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Tag } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  slideInRight,
  slideUp,
  staggerContainer,
} from '../animations/variants';
import { CartItem } from '../components/Features';
import PageTransition from '../components/Layout/PageTransition';
import {
  Badge,
  Button,
  Card,
  CartIllustration,
  EmptyState,
  Input,
} from '../components/UI';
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
      navigate('/login', { state: { from: { pathname: '/cart' } } });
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
      <PageTransition>
        <div className="container mx-auto px-4 py-16">
          <EmptyState
            illustration={<CartIllustration />}
            title="Your cart is empty"
            description="Looks like you haven't added any courses to your cart yet. Start browsing our catalog to find your next favorite course!"
            action={
              <Button
                onClick={() => navigate('/courses')}
                size="lg"
                className="px-8"
              >
                Browse Courses
              </Button>
            }
          />
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8 lg:py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col gap-8"
        >
          <motion.div variants={slideUp} className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(-1)}
              className="text-gray-500"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 lg:w-8 lg:h-8 text-primary" />
              Shopping Cart ({items.length})
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Cart Items List */}
            <motion.div variants={slideUp} className="lg:col-span-2 space-y-4">
              <Card className="p-0 overflow-hidden">
                <div className="divide-y divide-gray-100">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {items.map((course) => (
                      <CartItem
                        key={course.id}
                        course={course}
                        onRemove={removeFromCart}
                        className="px-4 lg:px-6"
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </Card>

              <div className="flex justify-between items-center">
                <Link
                  to="/courses"
                  className="text-primary hover:underline text-sm font-medium flex items-center group"
                >
                  <ArrowLeft className="w-4 h-4 mr-1 transition-transform group-hover:-translate-x-1" />
                  Keep Shopping
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearCart}
                  className="text-gray-500 hover:text-red-600"
                >
                  Clear Cart
                </Button>
              </div>
            </motion.div>

            {/* Sidebar Summary */}
            <div className="space-y-6">
              <motion.div variants={slideInRight}>
                <Card className="p-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-4">
                    Order Summary
                  </h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Original Price</span>
                      <span>{formatCurrency(total)}</span>
                    </div>

                    {appliedPromo && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="flex justify-between text-green-600 font-medium"
                      >
                        <span className="flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          Discount ({appliedPromo})
                        </span>
                        <span>-{formatCurrency(discount)}</span>
                      </motion.div>
                    )}

                    <div className="flex justify-between text-xl font-bold text-gray-900 pt-3 border-t">
                      <span>Total</span>
                      <span>{formatCurrency(finalTotal)}</span>
                    </div>

                    {discount > 0 && (
                      <motion.p
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-green-600 font-medium text-right mt-1"
                      >
                        You saved {formatCurrency(discount)}!
                      </motion.p>
                    )}
                  </div>

                  <Button
                    size="lg"
                    className="w-full mb-4 shadow-lg shadow-primary/20"
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    30-Day Money-Back Guarantee
                  </p>
                </Card>
              </motion.div>

              {/* Promo Code Input */}
              <motion.div variants={slideInRight}>
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-gray-900">
                      Apply Promo Code
                    </h3>
                    {appliedPromo && (
                      <Badge variant="success" size="sm">
                        Applied
                      </Badge>
                    )}
                  </div>
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <div className="flex-1">
                      <Input
                        placeholder="Enter code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="h-10 text-sm"
                        disabled={isApplyingPromo || !!appliedPromo}
                      />
                    </div>
                    <Button
                      type="submit"
                      variant="outline"
                      size="sm"
                      className="h-10 shrink-0"
                      isLoading={isApplyingPromo}
                      disabled={!promoCode.trim() || !!appliedPromo}
                    >
                      Apply
                    </Button>
                  </form>
                  {promoError && (
                    <p className="text-xs text-red-500 mt-2">{promoError}</p>
                  )}
                  {appliedPromo && (
                    <p className="text-xs text-green-600 mt-2">
                      Promo code applied successfully!
                    </p>
                  )}
                  {!appliedPromo && (
                    <p className="text-[10px] text-gray-400 mt-3">
                      Try code:{' '}
                      <span className="font-mono font-bold text-gray-500">
                        EDUTECH10
                      </span>
                    </p>
                  )}
                </Card>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Cart;
