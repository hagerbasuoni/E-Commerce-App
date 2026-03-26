import { useEffect, useState } from "react";
import { getProducts } from "../services/productsApi";
import ProductCard from "../components/ProductCard";

export default function Shop() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				setLoading(true);
				setError(null);
				const data = await getProducts();
				if (!cancelled) setProducts(data);
			} catch (e) {
				if (!cancelled) setError(e.message || "Error");
			} finally {
				if (!cancelled) setLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, []);

	if (loading) return <p>Loading…</p>;
	if (error) return <p style= {{color: "crimson" }}>{error}</p>;

	return (
		<div>
			<h2>Shop</h2>
			<div style= {{display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16}} >
				{products.map(p => (
					<ProductCard key={p.id} product={p} />
				))}
			</div>
		</div>
	);
}