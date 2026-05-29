function CategorySection() {
  const categories = [
    "Fruits",
    "Vegetables",
    "Snacks",
    "Bakery",
    "Drinks",
    "Dairy",
  ];

  return (
    <div className="container my-4">
      <div className="row g-3">
        {categories.map((category, index) => (
          <div className="col-6 col-md-2" key={index}>
            <div className="category-box text-center">
              <h6>{category}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategorySection;