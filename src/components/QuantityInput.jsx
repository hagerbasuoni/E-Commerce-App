export default function QuantityInput({ value, onChange }) {
	function setSafe(next) {
		const n = Number(next);
		if (Number.isNaN(n)) return;
		onChange(Math.max(0, n));
	}

	return (
		<div style= {{display: "flex", gap: 8, alignItems: "center" }}>
			<button type="button" onClick={() => setSafe(value - 1)}>-</button>
			<input
				type="number"
				min="0"
				value={value}
				onChange={e => setSafe(e.target.value)}
				style= {{width: 64 }}
			/>
			<button type="button" onClick={() => setSafe(value + 1)}>+</button>
		</div>
	);
}