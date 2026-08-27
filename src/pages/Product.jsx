import { useEffect,useMemo,useState } from "react";

import ProductCard  from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import useDebounce from "../hooks/useDebounce";

function Products({search}){
    const [products,setProducts]=useState([]);
    const [selectedCategory,setSelectedCategory]=useState("all");

    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    const debouncedSearch=useDebounce(search,500);


    useEffect(()=>{
        async function fetchProducts(){
            try{
                setLoading(true);
                setError("");

                const response=await fetch("https://dummyjson.com/products?limit=100");

                if (!response.ok){
                    throw new Error("Failed to fetch products");
                }

                const data=await response.json();

                setProducts(data.products);
            }catch(error){
                setError(error.message);
            }finally{
                setLoading(false);
            }
        }

        fetchProducts();
    },[]);

    const categories= useMemo(()=>{
        return [
            ...new Set(products.map((product)=> product.category))
        ];
    },[products]);



    const filteredProducts= useMemo(()=>{
        return products.filter((product)=>{
            const matchesCategory=selectedCategory === "all" ||product.category ===selectedCategory;

            const matchesSearch=product.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || product.category.toLowerCase().includes(debouncedSearch.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    },[products,selectedCategory,debouncedSearch]);

    if (loading){
        return(
            <section className="products-section" id="products">
                <h2>Products</h2>
                <p className="loading">Loading products...</p>
            </section>
        );
    }


    if(error){
        return (
            <secction className="products-section" id="products">
                <h2>Products</h2>
                <p className="error">Error:{error}</p>
            </secction>
        );
    }


    return(
        <section className="products-section" id="products">
            <h2>Explore Products</h2>
            <CategoryFilter categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
                {filteredProducts.length ===0  ? (
                    <p className="no-products">No products found</p>
                ) : (
                    <div className="product-grid">
                        {filteredProducts.map((product)=>(
                            <ProductCard key={product.id} product={product}/>
                        ))}
                    </div>

                )}
            
        </section>
    );



}

export default Products