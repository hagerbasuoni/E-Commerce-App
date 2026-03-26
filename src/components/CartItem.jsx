import { useCart } from "../context/CartContext";

export default function CartItem({ product, quantity }) {
	const { increase, decrease, remove } = useCart();

	return (
		<div style= {{border: "1px solid #eee", padding: 12, borderRadius: 8, display: "flex", gap: 12, alignItems: "center"}} >
			<img src={product.image} alt={product.title} style= {{width: 56, height: 56, objectFit: "contain" }} />
			<div style= {{flex: 1}} >
				<div style= {{fontWeight: 600, fontSize: 14}} >{product.title}</div>
				<div>Qty: {quantity}</div>
			</div>
			<div style= {{display: "flex", gap: 8}} >
				<button type="button" onClick={() => decrease(product.id)}>-</button>
				<button type="button" onClick={() => increase(product.id)}>+</button>
				<button type="button" onClick={() => remove(product.id)}>Remove</button>
			</div>
		</div>
	);
}