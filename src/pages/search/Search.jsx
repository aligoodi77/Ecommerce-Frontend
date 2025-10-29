import { useState } from "react";
import productsData from "../../data/products.json";
import ProductCards from "../shop/ProductCards";
import NotFoundPage from "../../components/NotFoundPage";

function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(productsData);

  function handleSearch() {
    const query = searchQuery.toLowerCase();

    const filtered = productsData.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
    );

    setFilteredProducts(filtered);
  }

  console.log(filteredProducts);

  return (
    <>
      <section className="section__container bg-primary-light">
        <h2 className="section__header capitalize">Search Products</h2>
        <p className="section__subheader">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita
          soluta beatae ratione fuga nobis nam ipsa earum error
        </p>
      </section>
      <section className="section__container">
        <div className="w-full mb-12 flex flex-col md:flex-row items-center justify-center gap-4">
          <input
            className="search-bar w-full max-w-4xl p-2 border rounded"
            type="text"
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for products..."
          />
          <button
            onClick={handleSearch}
            className="search-button w-full md:w-auto py-2 px-8 bg-primary
            text-white border rounded"
          >
            Search
          </button>
        </div>

        {filteredProducts.length > 0 ? (
          <ProductCards products={filteredProducts} />
        ) : (
          <NotFoundPage />
        )}
      </section>
    </>
  );
}

export default Search;
