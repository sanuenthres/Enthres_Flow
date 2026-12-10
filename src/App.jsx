import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Register from "./components/Register";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Register />
      </main>
    </>
  );
}
