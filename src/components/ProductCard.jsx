import { memo } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiGitMerge, FiShoppingBag, FiStar } from "react-icons/fi";
import { useStore } from "../context/StoreContext";
import { money } from "../utils/format";

function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist, compare, toggleCompare } =
    useStore();
  const liked = wishlist.some((item) => item.id === product.id);
  const compared = compare.some((item) => item.id === product.id);
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
        <div className="product-actions">
          <button
            className={liked ? "selected" : ""}
            onClick={() => toggleWishlist(product)}
            title="Sevimlilarga"
          >
            <FiHeart />
          </button>
          <button
            className={compared ? "selected" : ""}
            onClick={() => toggleCompare(product)}
            title="Taqqoslash"
          >
            <FiGitMerge />
          </button>
        </div>
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
      </div>
      <div className="product-info">
        <span className="product-category">
          {product.category} · {product.brand}
        </span>
        <Link className="product-name" to={`/product/${product.id}`}>
          {product.name}
        </Link>
        <div className="product-rating">
          <FiStar /> {product.rating}{" "}
          <span>({Math.floor(product.rating * 21)} sharh)</span>
        </div>
        <div className="product-price-row">
          <div>
            <strong>{money(product.price)}</strong>
            {product.oldPrice && <del>{money(product.oldPrice)}</del>}
          </div>
          <button
            onClick={() => addToCart(product)}
            aria-label="Savatchaga qo‘shish"
          >
            <FiShoppingBag />
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
