import React from "react";
import { Product } from "@/api/entities";
import { useQuery } from "@tanstack/react-query";
import HeroSection from "../components/home/HeroSection";
import ServicesPreview from "../components/home/ServicesPreview";
import FeaturedProducts from "../components/home/FeaturedProducts";
import CTASection from "../components/home/CTASection";
import { useCart } from "../components/shared/CartContext";

export default function Home() {
  const { addToCart } = useCart();

  const { data: products } = useQuery({
    queryKey: ["featured-products"],
    queryFn: () => Product.filter({ featured: true }),
    initialData: [],
  });

  return (
    <div>
      <HeroSection />
      <ServicesPreview />
      <FeaturedProducts products={products} onAddToCart={addToCart} />
      <CTASection />
    </div>
  );
}
