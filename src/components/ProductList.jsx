import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
    return (
    <section id="products" className="product-list">
        {products.map((product) => (
        <ProductCard key={product.id} {...product} />
        ))}
    </section>
    );
};

export default ProductList;
