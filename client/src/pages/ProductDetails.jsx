import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const ProductDetails = () => {
  const { products, navigate, currency, addToCart } = useAppContext();
  const { id } = useParams();
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);
  const product = products.find((item) => item._id === id);

  useEffect(() => {
    if (products.length > 0 && product) {
      const productsCopy = products.filter(
        (item) => product.category === item.category
      );
      setRelatedProducts(productsCopy.slice(0, 5));
    }
  }, [products, product]);

  useEffect(() => {
    setThumbnail(product?.image[0] ?? null);
  }, [product]);

  return (
    product && (
      <div className="mt-12 px-4 md:px-16 lg:px-24 xl:px-32 bg-gray-900 text-gray-200 min-h-screen">
        <p className="text-gray-400">
          <Link to={"/"} className="hover:text-primary">Home</Link> /{" "}
          <Link to={"/products"} className="hover:text-primary">Products</Link> /{" "}
          <Link to={`/products/${product.category.toLowerCase()}`} className="hover:text-primary">
            {product.category}
          </Link>{" "}
          / <span className="text-primary">{product.name}</span>
        </p>

        <div className="flex flex-col md:flex-row gap-16 mt-4">
          {/* Thumbnails */}
          <div className="flex gap-3">
            <div className="flex flex-col gap-3">
              {product.image.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setThumbnail(image)}
                  className="border border-gray-600 rounded overflow-hidden cursor-pointer max-w-24"
                >
                  <img src={image} alt={`Thumbnail ${index + 1}`} />
                </div>
              ))}
            </div>

            <div className="border border-gray-600 rounded overflow-hidden max-w-100">
              <img
                src={thumbnail}
                alt="Selected product"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="text-sm w-full md:w-1/2">
            <h1 className="text-3xl font-medium text-gray-200">{product.name}</h1>

            <div className="flex items-center gap-0.5 mt-1">
              {Array(5)
                .fill("")
                .map((_, i) => (
                  <img
                    src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                    alt=""
                    className="md:w-4 w-3.5"
                  />
                ))}
              <p className="text-base ml-2 text-gray-400">(4)</p>
            </div>

            <div className="mt-6">
              <p className="text-gray-500 line-through">
                MRP: {currency} {product.price}
              </p>
              <p className="text-2xl font-medium text-gray-200">
                MRP: {currency} {product.offerPrice}
              </p>
              <span className="text-gray-500">(inclusive of all taxes)</span>
            </div>

            <p className="text-base font-medium mt-6 text-gray-200">About Product</p>
            <ul className="list-disc ml-4 text-gray-400">
              {product.description.map((desc, index) => (
                <li key={index}>{desc}</li>
              ))}
            </ul>

            <div className="flex items-center mt-10 gap-4 text-base">
              <button
                onClick={() => addToCart(product._id)}
                className="w-full py-3.5 font-medium bg-gray-700 text-gray-200 hover:bg-gray-600 transition rounded"
              >
                Add to Cart
              </button>
              <button
                onClick={() => {
                  addToCart(product._id);
                  navigate("/cart");
                }}
                className="w-full py-3.5 font-medium bg-primary text-white hover:bg-primary-dull transition rounded"
              >
                Buy now
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="flex flex-col items-center mt-20">
          <div className="flex flex-col items-center w-max">
            <p className="text-3xl font-medium text-gray-200">Related Products</p>
            <div className="w-20 h-0.5 bg-primary rounded-full mt-2"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6 w-full">
            {relatedProducts
              .filter((product) => product.inStock)
              .map((product, index) => (
                <ProductCard key={index} product={product} darkTheme />
              ))}
          </div>
          <button
            onClick={() => {
              navigate("/products");
              scrollTo(0, 0);
            }}
            className="mx-auto cursor-pointer px-12 my-16 py-2.5 border border-gray-500 text-primary hover:bg-primary/10 transition rounded"
          >
            See More
          </button>
        </div>
      </div>
    )
  );
};

export default ProductDetails;
