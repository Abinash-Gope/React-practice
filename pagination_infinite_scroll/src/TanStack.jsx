import { keepPreviousData, useQueries, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { getAllProducts } from "./api/productApi";
import ProductCard from "../components/ProductCard";

const TanStack = () => {
  let limit = 10;
  const [page, setPage] = useState(0);

  let { data, isPending, isError, isPlaceholderData } = useQuery({
    queryKey: ["products", page],
    queryFn: () => getAllProducts(limit, page),
    placeholderData: keepPreviousData,
  });

  if (isPending) return "Loading...";
  if (isError) return "Something went wrong";
  console.log(data);

  let totalPages = Math.ceil(data.total / limit);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold">Our Products</h1>

        {/* FLEX WRAPPER */}
        <div
          style={{ opacity: isPlaceholderData ? "0.3" : 1 }}
          className="flex flex-wrap gap-6"
        >
          {data?.products.map((val) => (
            <div
              key={val.id}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
            >
              <ProductCard product={val} />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-5 flex justify-center gap-2">
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          className="w-40 h-10 bg-blue-200 rounded-xl border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg "
        >
          Prev
        </button>
        <span className="flex items-center justify-center w-30 h-10 bg-blue-300 rounded-lg">
          Page {page + 1} of {totalPages}
        </span>
        <button
          disabled={page >= totalPages - 1}
          onClick={() => setPage(page + 1)}
          className="w-40 h-10 bg-blue-200 rounded-xl border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg "
        >
          next
        </button>
      </div>
    </div>
  );
};

export default TanStack;
