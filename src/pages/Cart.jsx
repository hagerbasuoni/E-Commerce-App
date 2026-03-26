import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

export default function Cart() {
	const { cart } = useCart();
	const items = Object.values(cart);

	return (
		<div>
			<h2>Cart</h2>
			{items.length === 0 ? (
				<p>Your cart is empty.</p>
			) : (
				<div style= {{display: "grid", gap: 12 }}>
					{items.map(({ product, quantity }) => (
						<CartItem key={product.id} product={product} quantity={quantity} />
					))}
				</div>
			)}
		</div>
	);
}