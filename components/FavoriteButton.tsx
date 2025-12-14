"use client";
import { Product } from "@/sanity.types";
import useStore from "@/store";
import { Heart } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const FavoriteButton = ({
  showProduct = false,
  product,
}: {
  showProduct?: boolean;
  product?: Product | null | undefined;
}) => {
  const { favoriteProduct, addToFavorite } = useStore();
  const [existingProduct, setExistingProduct] = useState<Product | null>(null);
  useEffect(() => {
    const availableItem = favoriteProduct.find(
      (item) => item?._id === product?._id
    );
    setExistingProduct(availableItem || null);
  }, [product, favoriteProduct]);

  const handleFavorite = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.preventDefault();
    if (product?._id) {
      addToFavorite(product).then(() => {
        toast.success(
          existingProduct
            ? "Product removed successfully!"
            : "Product added successfully!"
        );
      });
    }
  };
  return (
    <>
      {!showProduct ? (
        <Link href={"/wishlist"} className="group relative">
          <Heart className="w-6 h-6 hover:text-primary_blue hoverEffect" />
          <span className="absolute -top-1 -right-1 bg-primary_blue text-white h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center">
            {favoriteProduct?.length ? favoriteProduct?.length : 0}
          </span>
        </Link>
      ) : (
        <button
          onClick={handleFavorite}
          className="group relative hover:text-primary_blue hoverEffect border border-primary_blue/80 hover:border-primary_blue p-1.5 rounded-sm"
        >
          {existingProduct ? (
            <Heart
              fill="#2563EB"
              className="text-primary_blue/80 group-hover:text-primary_blue hoverEffect mt-.5 w-6 h-6"
            />
          ) : (
            <Heart className="text-primary_blue/80 group-hover:text-primary_blue hoverEffect mt-.5 w-6 h-6" />
          )}
        </button>
      )}
    </>
  );
};

export default FavoriteButton;
