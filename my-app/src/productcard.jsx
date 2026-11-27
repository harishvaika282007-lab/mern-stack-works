function ProductCard({ name, age, image, stocksstatus }) {
    return (
        <div className="product-cart">
            <div className="hi"> This is from product card component</div>
            <h1>{name}</h1>
            <h2>{age}</h2>
            <img src={image} alt="product image" />
            <h3>{stocksstatus}</h3>
        </div>
    )
}
export default ProductCard