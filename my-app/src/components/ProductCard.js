import { Card, Button } from "react-bootstrap";
import { Heart, ShoppingCart } from "lucide-react";
import ProductRating from "./ProductRating";

function ProductCard({ product }) {
  return (
    <Card className="product-card h-100 border-0 shadow-sm">

      {/* Wishlist */}
      <div className="wishlist-btn">
        <Heart size={20} />
      </div>

      {/* Product Image */}
      <Card.Img
        variant="top"
        src={product.image}
        className="product-image"
      />

      <Card.Body>

        {/* Category */}
        <small className="text-muted">
          {product.category}
        </small>

        {/* Product Name */}
        <Card.Title className="mt-2 product-title">
          {product.name}
        </Card.Title>

        {/* Rating */}
        <div className="mb-2">
          <ProductRating
            rating={product.rating}
            reviews={product.reviews}
          />
        </div>

        {/* Price */}
        <h5 className="product-price">
          ${product.price}
        </h5>

      </Card.Body>

      <Card.Footer className="bg-white border-0">

        <Button
          variant="primary"
          className="w-100 add-cart-btn"
        >
          <ShoppingCart size={18} className="me-2" />
          Add to Cart
        </Button>

      </Card.Footer>

    </Card>
  );
}

export default ProductCard;