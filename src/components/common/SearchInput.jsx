import React, {useState, useEffect} from "react";

const SearchInput = ({setProducts}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 700);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  useEffect(() => {
    if (!debouncedSearchTerm.trim()) return; 

    const fetchSearchResults = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://dummyjson.com/products/search?q=${debouncedSearchTerm}`
        );
        const data = await response.json();

        setProducts(data.products);
        setLoading(false);
      } catch (err) {
        console.error("Search failed:", err);
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [debouncedSearchTerm]);

  return (
    <>
      <input
        type="text"
        placeholder="Search Products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="px-4 py-3 rounded-lg bg-white text-black w-full sm:w-80 shadow-md"
      />
    </>
  );
};

export default SearchInput;
