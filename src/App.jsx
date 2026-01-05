import { BrowserRouter ,Routes , Route} from "react-router-dom";
import ShopPage from "./pages/ShopPage";
import ProudectPage from "./pages/ProuductPage";


export default function App() {
  return (
	<div className="w-full h-dvh overflow-auto">
		<BrowserRouter>
		<Routes>
			 <Route path="/shop" element={<ShopPage />} />
			<Route path="/shop/product/:productId" element={<ProudectPage />} />

		</Routes>
		</BrowserRouter>
</div>
  )
}
