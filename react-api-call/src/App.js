// import "./App.css";
// import AddEmployee from "./components/AddEmployee";

// function App() {
//   return (
//     <div className="App">
//       {/* <h1>CRUD Operation Demo</h1> */}
//       <AddEmployee />
//     </div>
//   );
// }

// export default App;
import "./App.css";
import { lazy, Suspense } from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

// Lazy loading components
const Home = lazy(() => import("./pages/Home"));
const Cart = lazy(() => import("./pages/Cart"));
const Admin = lazy(() => import("./pages/Admin"));

function App() {
    return (
        <BrowserRouter>

            <nav>
                <Link to="/">Home</Link> {" | "}
                <Link to="/cart">Cart</Link> {" | "}
                <Link to="/admin">Admin</Link>
            </nav>

            <Suspense fallback={<h2>Loading page...</h2>}>

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/cart" element={<Cart />} />

                    <Route path="/admin" element={<Admin />} />

                </Routes>

            </Suspense>

        </BrowserRouter>
    );
}

export default App;