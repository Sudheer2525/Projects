import products from "../data/products";
import ProductCard from "../components/ProductCard";
import CategorySection from "../components/CategorySection";

function Home() {
  return (
    <>
      <div className="hero-section d-flex align-items-center justify-content-center text-center">
        <div>
          <h1>India's Last Minute App</h1>
          <p>Groceries delivered in minutes</p>
        </div>
      </div>

      <CategorySection />

      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Popular Products</h2>
        </div>

        <div className="row g-4">
          {products.map((product) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;