import NavBar from "./components/NavBar";
import Hero from "./pages/Hero";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className=" flex-1 flex flex-col">
        <Hero className="flex-10" />
        <Footer className="flex-1" />
      </main>
    </div>
  );
}

export default App;
