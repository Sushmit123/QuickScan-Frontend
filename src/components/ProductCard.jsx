import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { ShoppingCart, Barcode, Tag, Package } from "lucide-react";

export default function ProductCard({ product }) {
  if (!product) return null;

  // Provide fallbacks for missing data
  const productName = product?.name || "Unknown Product";
  const productBarcode = product?.barcode || "N/A";
  const productPrice = product?.price || "0";
  const productQuantity = product?.quantity ?? 0;
  const barcodeLength = productBarcode !== "N/A" ? productBarcode.length : 0;

  return (
    <Card className="overflow-hidden border-2 shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-3xl font-bold">{productName}</CardTitle>
            <CardDescription className="text-blue-100 mt-2">
              Product Details
            </CardDescription>
          </div>
          <ShoppingCart className="h-10 w-10" />
        </div>
      </CardHeader>

      <CardContent className="pt-6 space-y-4">
        {/* Barcode */}
        <div className="flex items-center space-x-3 pb-4 border-b">
          <Barcode className="h-5 w-5 text-gray-500" />
          <div className="flex-1">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Barcode
            </p>
            <p className="text-lg font-mono font-bold text-gray-900">
              {productBarcode}
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            {barcodeLength > 0 ? `${barcodeLength} digits` : "N/A"}
          </Badge>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-3 pb-4 border-b">
          <Tag className="h-5 w-5 text-green-500" />
          <div className="flex-1">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Price
            </p>
            <p className="text-2xl font-bold text-green-600">₹{productPrice}</p>
          </div>
          <Badge className="bg-green-100 text-green-800 border-green-300">
            In Stock
          </Badge>
        </div>

        {/* Quantity */}
        <div className="flex items-center space-x-3">
          <Package className="h-5 w-5 text-blue-500" />
          <div className="flex-1">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Available Quantity
            </p>
            <p className="text-xl font-bold text-gray-900">
              {productQuantity} units
            </p>
          </div>
          <Badge
            variant="outline"
            className={`text-sm font-semibold ${
              productQuantity > 10
                ? "border-green-500 text-green-700 bg-green-50"
                : productQuantity > 0
                  ? "border-yellow-500 text-yellow-700 bg-yellow-50"
                  : "border-red-500 text-red-700 bg-red-50"
            }`}
          >
            {productQuantity > 10
              ? "✓ Plenty"
              : productQuantity > 0
                ? "⚠ Low"
                : "✗ Out"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
