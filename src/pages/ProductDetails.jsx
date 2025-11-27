import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchItemById } from "../features/products/itemsSlice";
import Spinner from "../components/Spinner/Spinner";
import ErrorBox from "../components/ErrorBox/ErrorBox";
import BackButton from "../components/BackButton/BackButton";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    selectedItem: product,
    loadingItem,
    errorItem,
  } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchItemById(id));
  }, [id, dispatch]);

  if (loadingItem) return <Spinner />;
  if (errorItem) return <ErrorBox message={errorItem} />;
  if (!product) return <p>Product not found.</p>;

  return (
    <div>
      <div className="back-wrapper">
        <BackButton />
      </div>

      <h1>{product.title}</h1>
      <img
        src={product.thumbnail}
        alt={product.title}
        className="details-image"
      />
      <div className="details-info">
        <p>
          <strong>Description:</strong> {product.description}
        </p>
        <p>
          <strong>Price:</strong> ${product.price}
        </p>
        <p>
          <strong>Discount:</strong> {product.discountPercentage}%
        </p>
        <p>
          <strong>Rating:</strong> {product.rating} stars
        </p>
        <p>
          <strong>Brand:</strong> {product.brand}
        </p>
        <p>
          <strong>Category:</strong> {product.category}
        </p>
        <p>
          <strong>Stock:</strong> {product.stock} units
        </p>
      </div>
    </div>
  );
}

export default ProductDetails;
