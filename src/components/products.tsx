"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";


import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

import { ProductData, CategoryData } from "@/sanity/sanity.query";

interface Category {
  name: string;
  slug: string;
}

interface Product {
  _id: string;
  imageURL: string;
  name: string;
  price: number;
  description: string;
  category: Category | string;
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filters, setFilters] = useState({ category: "", price: "" });

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const productData = await ProductData();
        const categoryData = await CategoryData();

        console.log("Fetched products:", productData);
        console.log("Fetched categories:", categoryData);

        setProducts(productData);
        setFilteredProducts(productData);
        setCategories(categoryData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Filter on changes
  useEffect(() => {
    let filtered = [...products];

    if (filters.category) {
      filtered = filtered.filter((product) => {
        if (typeof product.category === "object" && product.category.slug) {
          return product.category.slug === filters.category;
        }
        return false;
      });
    }

    if (filters.price === "low-to-high") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (filters.price === "high-to-low") {
      filtered.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(filtered);
  }, [filters, products]);

  // Handlers
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, category: e.target.value }));
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, price: e.target.value }));
  };

  const handleFilterReset = () => {
    setFilters({ category: "", price: "" });
  };

  return (
    <div className="text-gray-800">
      {/* Header */}
      <div className="relative w-full h-[200px]">
        <div className="absolute inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <h1 className="text-white text-4xl font-bold">Our Products</h1>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-between items-center bg-gray-100 p-4 my-6 rounded-md">
        <div>
          <label className="mr-2 font-medium">Category:</label>
          <select value={filters.category} onChange={handleCategoryChange} className="border px-3 py-1 rounded">
            <option value="">All</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mr-2 font-medium">Price:</label>
          <select value={filters.price} onChange={handlePriceChange} className="border px-3 py-1 rounded">
            <option value="">All</option>
            <option value="low-to-high">Low to High</option>
            <option value="high-to-low">High to Low</option>
          </select>
        </div>

        <button
          onClick={handleFilterReset}
          className="bg-gray-300 hover:bg-gray-400 px-4 py-1 rounded text-sm text-gray-700"
        >
          Clear Filters
        </button>
      </div>

      {/* Products */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link
              key={product._id}
              href={{
                pathname: "/allproductlistpage",
                query: { product: JSON.stringify(product) },
              }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                <CardHeader>
                  {product.imageURL && (
                    <Image
                      src={product.imageURL}
                      alt={product.name}
                      width={300}
                      height={300}
                      className="rounded-t-md object-cover h-[200px] w-full"
                    />
                  )}
                </CardHeader>
                <CardTitle className="px-4 text-lg font-semibold">{product.name}</CardTitle>
                <CardFooter className="px-4 pb-4">
                  <p className="text-sm font-medium">${product.price}</p>
                </CardFooter>
              </Card>
            </Link>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No products found.</p>
        )}
      </div>

      {/* View Products Button */}
      <div className="flex justify-center py-10">
        <Link href="/productListing">
          <button className="bg-[#F9F9F9] py-3 px-6 rounded-md shadow text-[#2A254B] font-semibold">
            View More Products
          </button>
        </Link>
      </div>
    </div>
  );
}
