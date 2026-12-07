import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const App = () => {
  let limit = 10;
  const [product, setProduct] = useState(null);

  const [page, setPage] = useState(0);

  const getAllProducts = async () => {
    try {
      let res = await axios.get(
        `https://dummyjson.com/products?limit=${limit}&skip=${page * limit}`,
      );
      setProduct(res.data);
      console.log(product);
    } catch (error) {
      console.log("Error in Api", error);
    }
  };

  let totalPages = Math.ceil(product?.total / limit);
  console.log(totalPages);

  useEffect(() => {
    getAllProducts();
  }, [page]);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold">Our Products</h1>

        {/* FLEX WRAPPER */}
        <div className="flex flex-wrap gap-6">
          {product?.products.map((val) => (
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

export default App;
