"use client";

// components/InventoryDashboard.jsx
import { useState } from "react";

const InventoryDashboard = () => {
  // State management
  const [activeTab, setActiveTab] = useState("dashboard");
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Cotton Fabric",
      sku: "CTN-125",
      category: "Fabric",
      stock: 45,
      status: "In Stock",
      variations: ["Blue", "Red", "Green"],
    },
    {
      id: 2,
      name: "Sewing Thread",
      sku: "THD-458",
      category: "Thread",
      stock: 12,
      status: "Low Stock",
      variations: ["Black", "White"],
    },
    {
      id: 3,
      name: "Zippers",
      sku: "ZIP-789",
      category: "Accessories",
      stock: 86,
      status: "In Stock",
      variations: ["12 inch", "8 inch"],
    },
    {
      id: 4,
      name: "Measuring Tape",
      sku: "MTP-332",
      category: "Tools",
      stock: 5,
      status: "Out of Stock",
      variations: [],
    },
  ]);

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Fabric",
    stock: 0,
    variations: [],
  });

  const [saleProduct, setSaleProduct] = useState({
    productId: "",
    quantity: 1,
    customer: "",
  });

  // Function to handle product addition
  const handleAddProduct = (e) => {
    e.preventDefault();
    const newProductWithId = {
      ...newProduct,
      id: products.length + 1,
      sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
      status:
        newProduct.stock > 10
          ? "In Stock"
          : newProduct.stock > 0
          ? "Low Stock"
          : "Out of Stock",
    };
    setProducts([...products, newProductWithId]);
    setNewProduct({ name: "", category: "Fabric", stock: 0, variations: [] });
  };

  // Function to handle sales and stock deduction
  const handleRecordSale = (e) => {
    e.preventDefault();
    const updatedProducts = products.map((product) => {
      if (product.id === parseInt(saleProduct.productId)) {
        const newStock = product.stock - saleProduct.quantity;
        return {
          ...product,
          stock: newStock,
          status:
            newStock > 10
              ? "In Stock"
              : newStock > 0
              ? "Low Stock"
              : "Out of Stock",
        };
      }
      return product;
    });
    setProducts(updatedProducts);
    setSaleProduct({ productId: "", quantity: 1, customer: "" });
  };

  // Function to handle stock update
  const handleRestock = (id, amount) => {
    const updatedProducts = products.map((product) => {
      if (product.id === id) {
        const newStock = product.stock + amount;
        return {
          ...product,
          stock: newStock,
          status:
            newStock > 10
              ? "In Stock"
              : newStock > 0
              ? "Low Stock"
              : "Out of Stock",
        };
      }
      return product;
    });
    setProducts(updatedProducts);
  };

  // Calculate stats
  const totalProducts = products.length;
  const lowStockItems = products.filter((p) => p.status === "Low Stock").length;
  const outOfStockItems = products.filter(
    (p) => p.status === "Out of Stock"
  ).length;
  const totalValue = products.reduce(
    (sum, product) => sum + product.stock * 25,
    0
  ); // Assuming average value of $25 per item

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-blue-800 text-white p-4 fixed h-full">
        <div className="flex items-center justify-center mb-8 mt-4">
          <i className="fas fa-warehouse text-3xl mr-2"></i>
          <h1 className="text-2xl font-bold">FabricCraft</h1>
        </div>
        <nav>
          <ul>
            {[
              "dashboard",
              "products",
              "inventory",
              "sales",
              "reports",
              "settings",
            ].map((tab) => (
              <li key={tab} className="mb-2">
                <button
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center p-2 rounded hover:bg-blue-700 w-full text-left ${
                    activeTab === tab ? "bg-blue-700" : ""
                  }`}
                >
                  <i className={`fas fa-${getIconName(tab)} mr-3`}></i>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Inventory Dashboard
          </h2>
          <div className="flex items-center">
            <div className="relative mr-4">
              <input
                type="text"
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
            </div>
            <button
              onClick={() => setActiveTab("add-product")}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
            >
              <i className="fas fa-plus mr-2"></i> Add Product
            </button>
          </div>
        </header>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Total Products</p>
                <h3 className="text-2xl font-bold">{totalProducts}</h3>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <i className="fas fa-tshirt text-blue-600 text-xl"></i>
              </div>
            </div>
            <p className="text-green-500 text-sm mt-2">
              <i className="fas fa-arrow-up"></i> 12% from last month
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Low Stock Items</p>
                <h3 className="text-2xl font-bold">{lowStockItems}</h3>
              </div>
              <div className="bg-red-100 p-3 rounded-full">
                <i className="fas fa-exclamation-triangle text-red-600 text-xl"></i>
              </div>
            </div>
            <p className="text-red-500 text-sm mt-2">
              Needs immediate attention
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Out of Stock</p>
                <h3 className="text-2xl font-bold">{outOfStockItems}</h3>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <i className="fas fa-times-circle text-yellow-600 text-xl"></i>
              </div>
            </div>
            <p className="text-red-500 text-sm mt-2">Restock needed</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Total Value</p>
                <h3 className="text-2xl font-bold">
                  ${totalValue.toLocaleString()}
                </h3>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <i className="fas fa-dollar-sign text-purple-600 text-xl"></i>
              </div>
            </div>
            <p className="text-green-500 text-sm mt-2">
              <i className="fas fa-arrow-up"></i> 8% from last month
            </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow mb-6">
              <div className="p-4 border-b flex justify-between items-center">
                <h3 className="text-lg font-semibold">Recent Products</h3>
                <button className="text-blue-600 text-sm">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      <th className="px-6 py-3">Product</th>
                      <th className="px-6 py-3">Type</th>
                      <th className="px-6 py-3">Stock</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="h-10 w-10 flex-shrink-0 bg-blue-100 rounded-md flex items-center justify-center">
                              <i className="fas fa-tshirt text-blue-600"></i>
                            </div>
                            <div className="ml-4">
                              <div className="font-medium text-gray-900">
                                {product.name}
                              </div>
                              <div className="text-gray-500">
                                #{product.sku}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">{product.category}</td>
                        <td className="px-6 py-4">
                          {product.stock}{" "}
                          {product.category === "Fabric" ? "yards" : "units"}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              product.status === "In Stock"
                                ? "bg-green-100 text-green-800"
                                : product.status === "Low Stock"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {product.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-blue-600 hover:text-blue-900 mr-3">
                            <i className="fas fa-edit"></i>
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sales Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Record Sale</h3>
              <form onSubmit={handleRecordSale}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Select Product
                    </label>
                    <select
                      value={saleProduct.productId}
                      onChange={(e) =>
                        setSaleProduct({
                          ...saleProduct,
                          productId: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Select a product</option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.name} -{" "}
                          {product.variations.length > 0
                            ? product.variations[0]
                            : "Standard"}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={saleProduct.quantity}
                      onChange={(e) =>
                        setSaleProduct({
                          ...saleProduct,
                          quantity: parseInt(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Customer
                    </label>
                    <input
                      type="text"
                      value={saleProduct.customer}
                      onChange={(e) =>
                        setSaleProduct({
                          ...saleProduct,
                          customer: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Optional"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-700"
                    >
                      Record Sale & Deduct Stock
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Right Sidebar */}
          <div>
            {/* Add Product Form */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Add New Product</h3>
              <form onSubmit={handleAddProduct}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Product Name
                  </label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, name: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Cotton Fabric"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, category: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option>Fabric</option>
                    <option>Thread</option>
                    <option>Accessories</option>
                    <option>Tools</option>
                    <option>Notions</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Initial Stock
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={newProduct.stock}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        stock: parseInt(e.target.value),
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Quantity"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Variations (comma separated)
                  </label>
                  <input
                    type="text"
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        variations: e.target.value.split(","),
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Blue, Red, Green"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Add Product
                </button>
              </form>
            </div>

            {/* Low Stock Alert */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Low Stock Alert</h3>
              <div className="space-y-4">
                {products
                  .filter(
                    (p) =>
                      p.status === "Low Stock" || p.status === "Out of Stock"
                  )
                  .map((product) => (
                    <div
                      key={product.id}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        product.status === "Low Stock"
                          ? "bg-yellow-50"
                          : "bg-red-50"
                      }`}
                    >
                      <div>
                        <h4 className="font-medium">{product.name}</h4>
                        <p className="text-sm text-gray-500">
                          {product.status === "Low Stock"
                            ? `Only ${product.stock} units left`
                            : "Out of stock"}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRestock(product.id, 20)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <i className="fas fa-plus-circle"></i> Restock
                      </button>
                    </div>
                  ))}
                {products.filter(
                  (p) => p.status === "Low Stock" || p.status === "Out of Stock"
                ).length === 0 && (
                  <p className="text-center text-gray-500 py-4">
                    All products are well stocked!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function to get icon names for tabs
function getIconName(tab) {
  const icons = {
    dashboard: "th-large",
    products: "tshirt",
    inventory: "boxes",
    sales: "shopping-cart",
    reports: "chart-bar",
    settings: "cog",
  };
  return icons[tab] || "circle";
}

export default InventoryDashboard;
