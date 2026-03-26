import { useState } from "react";
import QuantityInput from "./QuantityInput";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
	const { addToCart } = useCart();
	const [qty, setQty] = useState(0);

	return (
		<div style= {{border: "1px solid #eee", padding: 12, borderRadius: 8 }}>
			<img src={product.image} alt={product.title} style= {{width: "100%", height: 160, objectFit: "contain"}}  />
			<h4 style= {{fontSize: 14 }}>{product.title}</h4>
			<p style= {{fontWeight: 700}} >${product.price}</p>

			<QuantityInput value={qty} onChange={setQty} />

			<button
				type="button"
				onClick={() => {
					addToCart(product, qty);
					setQty(0);
				}}
				style= {{marginTop: 8, width: "100%" }}
			>
				Add To Cart
			</button>
		</div>
	);
}