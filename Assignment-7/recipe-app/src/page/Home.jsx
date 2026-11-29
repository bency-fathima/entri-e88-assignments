
import { Link } from "react-router-dom";

function Home() {
  const categories = [
    {
      name: "Beef",
      image: "https://www.themealdb.com/images/category/beef.png"
    },
    {
      name: "Chicken",
      image: "https://www.themealdb.com/images/category/chicken.png"
    },
    {
      name: "Dessert",
      image: "https://www.themealdb.com/images/category/dessert.png"
    },
    {
      name: "Seafood",
      image: "https://www.themealdb.com/images/category/seafood.png"
    },
    {
      name: "Vegetarian",
      image: "https://www.themealdb.com/images/category/vegetarian.png"
    },
    {
      name: "Pasta",
      image: "https://www.themealdb.com/images/category/pasta.png"
    }
  ];

  return (
    <div className="home">

      <h1>Welcome to Recipe Finder 🍲</h1>

      <p>
        Discover delicious recipes and explore
        amazing food from around the world.
      </p>

      <Link to="/recipes" className="explore-btn">
        Explore Recipes
      </Link>

      <section className="categories">

        <h2>Explore Categories</h2>

        <div className="category-grid">

          {categories.map((category) => (
            <Link
              to={`/recipes?category=${category.name}`}
              className="category-card"
              key={category.name}
            >
              <img
                src={category.image}
                alt={category.name}
              />

              <h3>{category.name}</h3>
            </Link>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;
