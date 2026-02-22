import Category from './compponent/category';

export default async function HomePage() {
    const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php', {
        cache: 'no-store',
    });
    const data = await res.json();
    const categories = data.categories;
    console.log(categories);

    return (
        <div>
            <h1>Meal Categories</h1>
            <Category category={categories} />
        </div>
    );
}
