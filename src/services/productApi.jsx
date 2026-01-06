export const fetchProducts = async () => {
  const url =
    "https://stageapi.monkcommerce.app/task/products/search?search=Hat&page=2&limit=1";

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "72njgfa948d9aS7gs5",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();
  console.log("API response data:", data);
  return data?.map((product) => ({
    id: product.id,
    title: product.title,
    variants: product.variants.map((v) => ({
      id: v.id,
      title: v.title,
      price: v.price,
    })),
    image: {
      src: product.image?.src || "",
    },
  })) || [];
};
