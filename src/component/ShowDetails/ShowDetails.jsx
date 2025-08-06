import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import "./ShowDetails.css";

// 🛒 سلة الشراء
import { CartContext } from "../CartShoping/CartContext";
// 💖 المفضلة
import { FavoriteContext } from "../MyFavorites/FavoriteContext";

const ShowDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(0); // ✅ كمية المنتج

    const {
        addToCart,
        removeFromCart,
        cartItems,
        increaseQuantity,
        decreaseQuantity
    } = useContext(CartContext);

    const { favorites, addToFavorites, removeFromFavorites } = useContext(FavoriteContext);

    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
            setProduct(res.data);
        });
    });
    // useEffect(() => {
    //     axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
    //         setProduct(res.data);
    //     });
    // }, [id]);

    // useEffect(() => {
    //     axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
    //         setProduct({
    //             ...res.data,
    //             stock: Math.floor(Math.random() * 20) + 1
    //         });
    //     });
    // }, [id]);

    // if (!product) return <p className="text-center mt-5">جارٍ التحميل...</p>;
    if (!product) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "300px" }}>
                <div className="spinner-border text-primary" role="status">
                    {/* <span className="visually-hidden">Loading...</span> */}
                </div>
            </div>
        );
    }


    const isInCart = cartItems.some(item => item.id === product.id);
    const getCartQuantity = () => {
        const item = cartItems.find(item => item.id === product.id);
        return item ? item.quantity : 0;
    };

    const isFavorite = favorites.some(item => item.id === product.id);

    return (
        <div className="container show-details-container">
            <div className="row">
                <div className="col-md-5 d-flex justify-content-center">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="show-details-image"
                    />
                </div>

                <div className="col-md-7">
                    <h2 className="show-details-title">{product.title}</h2>
                    <p className="text-muted">{product.category}</p>
                    <h4 className="show-details-price">${product.price}</h4>
                    <p>{product.description}</p>

                    {/* ✅ تحديد الكمية */}
                    {!isInCart && (
                        <div className="mb-3">
                            <label className="form-label fw-bold">الكمية:</label>
                            <input
                                type="number"
                                // min="1"
                                // max={product.stock}
                                value={quantity}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                className="form-control w-25"
                            />
                        </div>
                    )}

                    <div className="show-details-buttons mt-3 d-flex gap-3">
                        {/* ✅ زر السلة */}
                        {!isInCart ? (
                            <button
                                className="btn btn-success"
                                onClick={() => addToCart(product, quantity)}
                            >
                                🛒 أضف إلى السلة
                            </button>
                        ) : (
                            <div className="d-flex align-items-center gap-2">
                                <button
                                    className="btn btn-danger"
                                    onClick={() => removeFromCart(product.id)}
                                >
                                    ❌ إزالة من السلة
                                </button>
                                <button
                                    className="btn btn-warning"
                                    onClick={() => decreaseQuantity(product.id)}
                                >
                                    -
                                </button>
                                <span>{getCartQuantity()}</span>
                                <button
                                    className="btn btn-success"
                                    onClick={() => increaseQuantity(product.id)}
                                >
                                    +
                                </button>
                            </div>
                        )}

                        {/* زر المفضلة */}
                        <button
                            className={`btn ${isFavorite ? "btn-danger" : "btn-outline-danger"}`}
                            onClick={() =>
                                isFavorite
                                    ? removeFromFavorites(product.id)
                                    : addToFavorites(product)
                            }
                        >
                            ❤️ {isFavorite ? "إزالة من المفضلة" : "مفضلة"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShowDetails;
