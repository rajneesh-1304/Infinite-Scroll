'use client'
import axios from 'axios';
import { useEffect, useState } from 'react'

const NewHome = () => {
  const limit = 10;
  const [page, setPage] = useState(1);
  const [recipe, setRecipe] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleScroll = () => {
    if (window.innerHeight + document.documentElement.scrollTop + 1 >= document.documentElement.scrollHeight && !loading) {
      setPage((prev) => prev + 1);
    }
  }

  const fetchData = async () => {
    setLoading(true);
    try {
      const skip = (page - 1) * limit;
      const response = await axios.get(`https://dummyjson.com/recipes?limit=${limit}&skip=${skip}`);
      const newRecipes = response.data.recipes;

      setRecipe(prev => [...prev, ...newRecipes]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  useEffect(() => {
    fetchData();
  }, [page])

  return (
    <div style={{ padding: "20px" }}>
      {recipe.map((r, index) => (
        <div key={`${r.id}-${index}`} style={{ padding: "10px", border: "1px solid #ccc", marginBottom: "30px" }}>
          <h3>{r.name}</h3>
          <p>Cuisine: {r.cuisine}</p>
        </div>
      ))}

      {loading && <p style={{ textAlign: 'center', fontWeight: 'bold' }}>Loading more recipes...</p>}
    </div>
  )
}

export default NewHome;