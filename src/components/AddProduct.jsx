import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Trash2, Edit2, Plus, AlertCircle } from "lucide-react";
import {
  addProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
} from "../api/api";

export default function AddProduct() {
  const [formData, setFormData] = useState({
    barcode: "",
    name: "",
    price: "",
    quantity: "",
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch all products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getAllProducts();
      setProducts(res.data || []);
      setError("");
    } catch (err) {
      setError("Failed to fetch products");
      console.error(err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      if (
        !formData.barcode ||
        !formData.name ||
        !formData.price ||
        formData.quantity === ""
      ) {
        setError("All fields are required");
        setLoading(false);
        return;
      }

      const productData = {
        barcode: formData.barcode,
        name: formData.name,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity),
      };

      if (editingId) {
        await updateProduct(editingId, productData);
        setSuccessMessage("Product updated successfully!");
        setEditingId(null);
      } else {
        await addProduct(productData);
        setSuccessMessage("Product added successfully!");
      }

      setFormData({ barcode: "", name: "", price: "", quantity: "" });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save product");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setFormData({
      barcode: product.barcode,
      name: product.name,
      price: product.price.toString(),
      quantity: product.quantity.toString(),
    });
    setEditingId(product.id);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      setLoading(true);
      await deleteProduct(id);
      setSuccessMessage("Product deleted successfully!");
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete product");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({ barcode: "", name: "", price: "", quantity: "" });
    setEditingId(null);
    setError("");
  };

  return (
    <div className="w-full ">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ================= LEFT SIDE - PRODUCT LIST ================= */}
        <div className="lg:col-span-2">
          <Card className=" border border-gray-200 rounded-2xl h-[750px] flex flex-col">
            <CardHeader className="bg-gradient-to-r from-purple-900 to-purple-700 text-white rounded-t-2xl">
              <CardTitle className="text-lg font-semibold">
                Products List
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 overflow-hidden p-0 ">
              {products.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <div className="text-5xl mb-3">📦</div>
                  <p className="font-medium">No products added yet</p>
                </div>
              ) : (
                <div className="h-full overflow-y-auto ">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-gray-100 border-b">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold">
                          Barcode
                        </th>
                        <th className="text-left px-4 py-3 font-semibold">
                          Name
                        </th>
                        <th className="text-left px-4 py-3 font-semibold">
                          Price
                        </th>
                        <th className="text-left px-4 py-3 font-semibold">
                          Qty
                        </th>
                        <th className="text-center px-4 py-3 font-semibold">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {products.map((product) => (
                        <tr
                          key={product.id}
                          className="border-b hover:bg-gray-50 transition"
                        >
                          <td className="px-4 py-3 font-mono font-semibold">
                            {product.barcode}
                          </td>

                          <td className="px-4 py-3">{product.name}</td>

                          <td className="px-4 py-3 text-green-600 font-semibold">
                            ₹{product.price}
                          </td>

                          <td className="px-4 py-3">
                            <Badge
                              className={
                                product.quantity > 10
                                  ? "bg-green-100 text-green-700"
                                  : product.quantity > 0
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-red-100 text-red-700"
                              }
                            >
                              {product.quantity}
                            </Badge>
                          </td>

                          <td className="px-4 py-3 flex justify-center gap-2">
                            <button
                              onClick={() => handleEdit(product)}
                              className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>

                            <button
                              onClick={() => handleDelete(product.id)}
                              className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* ================= RIGHT SIDE - FORM ================= */}
        <div className="lg:col-span-1">
          <Card className="shadow-xl border border-gray-200 rounded-2xl">
            <CardHeader className="bg-gradient-to-r from-green-600 to-green-500 text-white rounded-t-2xl">
              <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                <Plus className="h-5 w-5" />
                {editingId ? "Edit Product" : "Add Product"}
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Inputs */}
                {/* <input
                  type="text"
                  name="barcode"
                  placeholder="Barcode Number"
                  value={formData.barcode}
                  onChange={handleInputChange}
                  disabled={editingId !== null}
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                /> */}
                <input
                  type="text"
                  name="barcode"
                  placeholder="Barcode Number"
                  value={formData.barcode}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, ""); // remove non-digits
                    if (value.length <= 13) {
                      handleInputChange({
                        target: { name: "barcode", value },
                      });
                    }
                  }}
                  disabled={editingId !== null}
                  maxLength={13}
                  pattern="\d{13}"
                  inputMode="numeric"
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Product Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                />

                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                />

                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                />

                {/* Buttons */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition"
                >
                  {loading
                    ? "Saving..."
                    : editingId
                      ? "Update Product"
                      : "Add Product"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="w-full py-2 bg-gray-300 rounded-xl"
                  >
                    Cancel
                  </button>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
