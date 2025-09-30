import "./App.css";
import Hero from "./components/Hero";
import Feature from "./components/Feature";
import StudioSpaces from "./components/StudioSpaces";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/error/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <main className="w-full">
        <Hero />
        <Feature />
        <StudioSpaces />
        <Footer />
      </main>
    </ErrorBoundary>
  );
}

export default App;
