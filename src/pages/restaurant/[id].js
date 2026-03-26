import { useCart } from "../../context/CartContext";

export default function RestaurantPage() {
  const { addToCart } = useCart();

  return (
    <div>
      <h1>Menu</h1>

      <div>
        <p>Pizza - ₹200</p>
        <button onClick={() => addToCart({ name: "Pizza", price: 200 })}>
          Add to Cart
        </button>
      </div>

      <div>
        <p>Burger - ₹150</p>
        <button onClick={() => addToCart({ name: "Burger", price: 150 })}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}