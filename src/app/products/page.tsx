"use client";
import { useState, useEffect } from 'react';
import { ProductData } from '@/sanity/sanity.query';



export default function Products() {
    interface Product {
        _id: string;
        name: string;
        slug: string;
        price:string;
        imageURL: string;
    }

    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await ProductData();
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };

        fetchProducts();
    }, []);


    return (
        <div>
            <h1>Products</h1>
        </div>
    );
}