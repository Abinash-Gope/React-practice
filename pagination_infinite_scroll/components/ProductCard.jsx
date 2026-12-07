
import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="group h-full w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Image */}
      <div className="flex h-52 items-center justify-center bg-gray-50 p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain transition-transform group-hover:scale-105"
        />
      </div>

      {/* Details */}
      <div className="flex flex-col p-4">

        <span className="w-fit rounded-full bg-purple-100 px-3 py-1 text-xs font-medium capitalize text-purple-700">
          {product.category}
        </span>

        <h2 className="mt-3 truncate text-base font-bold text-gray-900">
          {product.title}
        </h2>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
          {product.description}
        </p>

        {/* Price */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              ${product.price}
            </h3>

            <p className="text-xs text-gray-500">
              ⭐ {product.rating} / 5
            </p>
          </div>

          <button className="shrink-0 rounded-lg bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-purple-700">
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;