import { useState, useEffect } from "react";
import BarcodeScanner from "./BarcodeScanner";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { getProductByBarcode, checkout } from "../api/api";
import {
  AlertCircle,
  Trash2,
  Loader2,
  ShoppingCart,
  X,
  MessageCircle,
} from "lucide-react";
import { FaCamera } from "react-icons/fa";

export default function Billing() {
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("");
  const [scannedProduct, setScannedProduct] = useState(null);
  const [quantityInput, setQuantityInput] = useState("");

  useEffect(() => {
    return () => {
      console.log("Billing unmounted → Camera stopped");
    };
  }, []);

  const handleScan = async (barcode) => {
    setLoading(true);
    setError("");
    try {
      const res = await getProductByBarcode(barcode);
      setScannedProduct(res.data);
      setQuantityInput("");
    } catch (err) {
      setError(`Product with barcode "${barcode}" not found`);
      setScannedProduct(null);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!scannedProduct) {
      setError("Please scan a product first");
      return;
    }

    if (!quantityInput || parseInt(quantityInput) <= 0) {
      setError("Please enter a valid quantity");
      return;
    }

    const quantity = parseInt(quantityInput);
    if (quantity > scannedProduct.quantity) {
      setError(`Only ${scannedProduct.quantity} units available`);
      return;
    }

    // Check if product already in cart
    const existingItem = cartItems.find(
      (item) => item.product_id === scannedProduct.id,
    );

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > scannedProduct.quantity) {
        setError(`Only ${scannedProduct.quantity} units available`);
        return;
      }
      setCartItems(
        cartItems.map((item) =>
          item.product_id === scannedProduct.id
            ? { ...item, quantity: newQuantity }
            : item,
        ),
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          product_id: scannedProduct.id,
          quantity: quantity,
          price: scannedProduct.price,
          name: scannedProduct.name,
        },
      ]);
    }

    setScannedProduct(null);
    setQuantityInput("");
    setError("");
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(cartItems.filter((item) => item.product_id !== productId));
  };

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const generateWhatsAppMessage = () => {
    const timestamp = new Date().toLocaleString();
    const total = calculateTotal();

    let message = `📋 *Smart Billing Invoice*\n\n`;
    message += `*From:* 9834589070 (Seller)\n`;
    message += `*To:* ${mobileNumber}\n`;
    message += `*Date & Time:* ${timestamp}\n\n`;
    message += `*━━━━━━━━━━━━━━━━━━━━━━*\n`;
    message += `*ITEMS ORDERED:*\n`;
    message += `*━━━━━━━━━━━━━━━━━━━━━━*\n\n`;

    cartItems.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      message += `${index + 1}. *${item.name}*\n`;
      message += `   Qty: ${item.quantity} × ₹${item.price} = ₹${itemTotal}\n\n`;
    });

    message += `*━━━━━━━━━━━━━━━━━━━━━━*\n`;
    message += `*SUMMARY:*\n`;
    message += `Total Items: ${cartItems.length}\n`;
    message += `Total Quantity: ${cartItems.reduce((sum, item) => sum + item.quantity, 0)}\n`;
    message += `*Total Amount: ₹${total}*\n`;
    message += `*━━━━━━━━━━━━━━━━━━━━━━*\n\n`;
    message += `Thank you for your purchase! 🙏`;

    return message;
  };

  const sendWhatsAppMessage = () => {
    const message = generateWhatsAppMessage();
    const phoneNumber = mobileNumber.replace(/[^0-9]/g, "");
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      setError("Cart is empty");
      return;
    }

    if (!mobileNumber || mobileNumber.trim() === "") {
      setError("Please enter mobile number");
      return;
    }

    setLoading(true);
    try {
      const checkoutData = {
        items: cartItems,
        mobile: mobileNumber,
        total: calculateTotal(),
      };

      await checkout(checkoutData);

      // Send WhatsApp message after checkout success
      setTimeout(() => {
        sendWhatsAppMessage();
      }, 500);

      setShowSuccess(true);
      setCartItems([]);
      setMobileNumber("");

      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Checkout failed. Please try again.",
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const total = calculateTotal();

  return (
    <div className="space-y-6 ">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scanner Section (Left) */}
        <div className="lg:col-span-1.5">
          <Card className=" h-full">
            <CardHeader className=" bg-gradient-to-r from-purple-900 to-purple-700 text-white rounded-t-2xl">
              <CardTitle className="flex items-center space-x-2">
                <span className="text-3xl">
                  <FaCamera size={20} />
                </span>
                <span>Scan Products</span>
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-6 space-y-6">
              {/* Barcode Scanner */}
              <div>
                <BarcodeScanner onDetected={handleScan} />
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-start space-x-3 bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
                  <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-800 font-semibold">Error</p>
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                </div>
              )}

              {/* Loading State */}
              {loading && !scannedProduct && (
                <div className="flex items-center justify-center space-x-3 bg-blue-50 border-2 border-blue-200 rounded-lg p-6 animate-pulse">
                  <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                  <p className="text-blue-700 font-medium">Scanning...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Cart Section (Right) */}
        <div className="lg:col-span-2">
          <Card className="border-2 shadow-lg sticky top-6">
            <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white rounded-t-2xl">
              <CardTitle className="flex items-center space-x-2">
                <ShoppingCart className="h-6 w-6" />
                <span>Shopping Cart</span>
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🛒</div>
                  <p className="text-gray-500 text-sm">Cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Cart Items */}
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div
                        key={item.product_id}
                        className="bg-gray-50 rounded-lg p-3 border border-gray-200"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-semibold text-gray-900 text-sm">
                            {item.name}
                          </p>
                          <button
                            onClick={() =>
                              handleRemoveFromCart(item.product_id)
                            }
                            className="p-1 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="space-y-1 text-xs text-gray-600 mb-2">
                          <p>Price: ₹{item.price}</p>
                          <p>Qty: {item.quantity}</p>
                        </div>

                        <div className="font-semibold text-green-600">
                          Total: ₹{item.price * item.quantity}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="border-t-2 border-gray-200 pt-4"></div>

                  {/* Total */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-semibold text-gray-700">
                        Total Price:
                      </span>
                      <span className="text-2xl font-bold text-green-600">
                        ₹{total}
                      </span>
                    </div>

                    {/* Mobile Number */}
                    {/* <div className="space-y-2 mb-4">
                      <label className="block text-xs font-medium text-gray-700">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="Enter mobile number"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                      />
                    </div> */}
                    <div className="space-y-2 mb-4">
                      <label className="block text-xs font-medium text-gray-700">
                        Mobile Number *
                      </label>

                      <input
                        type="tel"
                        value={mobileNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, ""); // allow digits only
                          if (value.length <= 10) {
                            setMobileNumber(value);
                          }
                        }}
                        placeholder="Enter 10 digit mobile number"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                      />

                      {mobileNumber && mobileNumber.length !== 10 && (
                        <p className="text-red-500 text-xs">
                          Mobile number must be exactly 10 digits
                        </p>
                      )}
                    </div>

                    {/* Checkout Button */}
                    <button
                      onClick={handleCheckout}
                      disabled={loading || cartItems.length === 0}
                      className="w-full px-4 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-500 transition-all flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="h-5 w-5" />
                      {loading
                        ? "Processing..."
                        : "Done - Checkout & Send WhatsApp"}
                    </button>

                    {/* WhatsApp Info */}
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg text-center">
                      <p className="text-xs text-green-700">
                        <span className="font-semibold">
                          📲 WhatsApp Receipt:
                        </span>{" "}
                        Invoice will be sent to the mobile number via WhatsApp
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Product Details Modal */}
      {scannedProduct && (
        <div className="fixed inset-0 flex items-end sm:items-center justify-center bg-black bg-opacity-50 z-50 ">
          <Card className="w-full sm:w-96 border-2 shadow-2xl animate-in fade-in slide-in-from-bottom duration-300">
            <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white flex items-center justify-between">
              <CardTitle>Product Details</CardTitle>
              <button
                onClick={() => {
                  setScannedProduct(null);
                  setQuantityInput("");
                  setError("");
                }}
                className="p-1 hover:bg-green-600 rounded-lg transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </CardHeader>

            <CardContent className="pt-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-gray-600 uppercase">
                  Product Name
                </p>
                <p className="text-xl font-bold text-gray-900">
                  {scannedProduct.name}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-gray-600 uppercase">
                    Price
                  </p>
                  <p className="text-lg font-bold text-green-600">
                    ₹{scannedProduct.price}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-600 uppercase">
                    Available
                  </p>
                  <p className="text-lg font-bold text-gray-900">
                    {scannedProduct.quantity} units
                  </p>
                </div>
              </div>

              {error && (
                <div className="flex items-start space-x-2 bg-red-50 border-l-4 border-red-500 rounded p-3">
                  <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity to Add *
                </label>
                <input
                  type="number"
                  value={quantityInput}
                  onChange={(e) => setQuantityInput(e.target.value)}
                  placeholder="e.g., 2"
                  min="1"
                  max={scannedProduct.quantity}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  autoFocus
                />
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => {
                    setScannedProduct(null);
                    setQuantityInput("");
                    setError("");
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddToCart}
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:bg-gray-400 transition-colors"
                >
                  {loading ? "Adding..." : "Add to Cart"}
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <Card className="border-4 border-green-500 shadow-2xl animate-in fade-in scale-in duration-300">
            <CardContent className="pt-8 pb-8 text-center">
              <div className="text-6xl mb-6 animate-bounce">✅</div>
              <h2 className="text-3xl font-bold text-green-600 mb-2">
                Bill Successful!
              </h2>
              <p className="text-gray-600 mb-4">
                Your billing transaction is complete.
              </p>
              <div className="bg-green-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-green-600">₹{total}</p>
              </div>
              <p className="text-xs text-gray-500">Thank you for shopping!</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
