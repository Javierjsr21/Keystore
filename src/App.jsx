import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import products from "./products.json";
import "./App.css";

function App() {
  return (  
    <>
      <Header />
      <main>
      <ProductList products={products} />
      </main>
      <Footer />
    </>
  );
}

export default App;
