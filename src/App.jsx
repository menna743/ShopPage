import { BrowserRouter ,Routes , Route, Link} from "react-router-dom";
import ShopPage from "./pages/ShopPage";
import ProudectPage from "./pages/ProuductPage";


export default function App() {
  return (
	<div className="w-full h-dvh overflow-auto">
		<BrowserRouter>
		<Routes>
			<Route path="/" element={<Link to="/shop">Home</Link>} />
			 <Route path="/shop" element={<ShopPage />} />
			<Route path="/shop/product/:productId" element={<ProudectPage />} />

		</Routes>
		</BrowserRouter>
</div>
  )
}
