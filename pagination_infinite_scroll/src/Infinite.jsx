import { useEffect, useRef } from "react";
import ProductCard from "../components/ProductCard";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getAllProducts } from "./api/productApi";

const Infinite = () => {
  let limit = 10;

  let { data, isPending, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["products"],
      queryFn: ({ pageParam }) => getAllProducts(limit, pageParam),
      initialPageParam: 0,
      getNextPageParam: (lastPage, allPage) => {
        let loadedData = allPage.length * limit;
        if (loadedData < lastPage.total) return loadedData;

        return undefined;
      },
    });

  const loadMoreRef = useRef(null);

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) fetchNextPage();
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isPending) return "loading...";

  let allProducts = data?.pages?.flatMap((val) => val.products) ?? [];

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold">Our Products</h1>

        {/* FLEX WRAPPER */}
        <div className="flex flex-wrap gap-6">
          {allProducts.map((val) => (
            <div className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]">
              <ProductCard key={val.id} product={val} />
            </div>
          ))}
        </div>
        <div ref={loadMoreRef} aria-hidden="true" />
        <div className="flex justify-center items-center mt-5">
          {hasNextPage && (
            <button
              onClick={() => fetchNextPage()}
              className="flex items-center justify-center w-30 h-10 bg-blue-300 rounded-lg border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {isFetchingNextPage ? "loading..." : "load more"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Infinite;
