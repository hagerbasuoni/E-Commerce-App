import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
	const { totalItems } = useCart();

	const linkStyle = ({ isActive }) => ({
		marginRight: 12,
		textDecoration: "none",
		fontWeight: isActive ? 700 : 400,
	});

	return (
		<nav style= {{padding: 16, borderBottom: "1px solid #eee"}} >
			<NavLink to="/" style={linkStyle}>Home</NavLink>
			<NavLink to="/shop" style={linkStyle}>Shop</NavLink>
			<NavLink to="/cart" style={linkStyle}>
				Cart{totalItems > 0 ? ` (${totalItems})` : ""}
			</NavLink>
		</nav>
	);
}