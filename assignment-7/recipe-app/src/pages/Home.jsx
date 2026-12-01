import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="page">
            <h1>Recipe Search App</h1>
            <p>Search for recipes and save your favourites.</p>
            <Link to="/recipes" className="btn">
                Explore Recipes
            </Link>
        </div>
    );
};

export default Home;