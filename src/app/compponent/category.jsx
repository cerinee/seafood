"use client"
import React, { useEffect, useState } from 'react'

export default function Category({ category }) {
    const [selectedCat, setSelectedCat] = useState(null);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const resp = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCat}`);
            const data = await resp.json();
            setProducts(data.category);
        };
        fetchData();
    }, [selectedCat]);

    return (
        <div>
            {category && category.map(prod => (
                <div
                    key={prod.idCategory}
                    onClick={() => setSelectedCat(prod.strCategory)}
                >
                    {prod.strCategory}
                </div>
            ))}
            {products.length > 0 ? (
                products.map((meal) => (
                    <div key={meal.idMeal}>
                        <img src={meal.strMealThumb} alt={meal.strMeal} width="150" />
                        <p>{meal.strMeal}</p>
                    </div>
                ))
            ) : selectedCat ? (
                <p>No meals found for this category.</p>
            ) : (
                <p>Please select a category above.</p>
            )}
        </div>

    );
}