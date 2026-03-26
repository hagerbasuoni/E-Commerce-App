import { Link, Route, Routes } from "react-router-dom";
import { routes } from "./routes";
import Navbar from "../components/Navbar";

export default function App() {
	return (
		<div>
			<Navbar />
			<main style= {{padding: 16 }}>
				<Routes>
					{routes.map(r => (
						<Route key={r.path} path={r.path} element={r.element} />
					))}
					<Route
						path="*"
						element={
							<div>
								<p>Not found</p>
								<Link to="/">Go home</Link>
							</div>
						}
					/>
				</Routes>
			</main>
		</div>
	);
}