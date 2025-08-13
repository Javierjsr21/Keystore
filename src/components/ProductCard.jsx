const ProductCard = ({ image, title, description, category, price, rating }) => {
    return (
    <div className="product-card">
        <img src={image} alt={title} />
        <h3>{title}</h3>
        <p><strong>Categoría:</strong> {category}</p>
        <p className="descripcion">{description}</p>
        <p className="price">${price}</p>
        <p className="rating">⭐ {rating.rate} ({rating.count} reseñas)</p>
    </div>
    );
};

export default ProductCard;
