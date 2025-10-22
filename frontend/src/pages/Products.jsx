import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Plus, Search } from 'lucide-react';
import { Input } from '../components/ui/input';

const Products = () => {
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      category: 'Electronics',
      price: 89.99,
      stock: 45,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop'
    },
    {
      id: 2,
      name: 'Smart Watch Pro',
      category: 'Electronics',
      price: 299.99,
      stock: 23,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop'
    },
    {
      id: 3,
      name: 'Laptop Stand',
      category: 'Accessories',
      price: 49.99,
      stock: 67,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=150&h=150&fit=crop'
    },
    {
      id: 4,
      name: 'Mechanical Keyboard',
      category: 'Electronics',
      price: 129.99,
      stock: 34,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=150&h=150&fit=crop'
    },
    {
      id: 5,
      name: 'USB-C Hub',
      category: 'Accessories',
      price: 39.99,
      stock: 89,
      image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=150&h=150&fit=crop'
    },
    {
      id: 6,
      name: 'Wireless Mouse',
      category: 'Electronics',
      price: 59.99,
      stock: 56,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=150&h=150&fit=crop'
    }
  ];

  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-semibold">Products</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Chloe Walker</span>
          <Avatar>
            <AvatarImage src="https://i.pravatar.cc/150?img=1" />
            <AvatarFallback>CW</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {/* Actions Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              type="text"
              placeholder="Search products..."
              className="pl-10"
            />
          </div>
          <Button className="bg-teal-500 hover:bg-teal-600 text-white">
            <Plus size={18} className="mr-2" />
            Add Product
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-0">
            <p className="text-sm text-gray-600 mb-2">Total Products</p>
            <p className="text-3xl font-bold">156</p>
            <p className="text-xs text-green-600 mt-1">+12% from last month</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-0">
            <p className="text-sm text-gray-600 mb-2">In Stock</p>
            <p className="text-3xl font-bold">142</p>
            <p className="text-xs text-green-600 mt-1">91% availability</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-0">
            <p className="text-sm text-gray-600 mb-2">Low Stock</p>
            <p className="text-3xl font-bold">14</p>
            <p className="text-xs text-red-600 mt-1">Needs attention</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 border-0">
            <p className="text-sm text-gray-600 mb-2">Categories</p>
            <p className="text-3xl font-bold">8</p>
            <p className="text-xs text-gray-600 mt-1">Active categories</p>
          </Card>
        </div>

        {/* Products Grid */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-6">Product List</h2>
          <div className="grid grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-base mb-1">{product.name}</h3>
                      <p className="text-xs text-gray-500">{product.category}</p>
                    </div>
                    <span className="text-lg font-bold text-teal-600">${product.price}</span>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-600">Stock: {product.stock}</span>
                    <Button size="sm" variant="outline" className="text-xs">
                      Edit
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Products;