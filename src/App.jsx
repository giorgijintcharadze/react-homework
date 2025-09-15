import Card from "./components/Card/Card";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";

function App() {
  return (
    <>
      <div>
        <Header />
        <Hero />
        <div className="cards-container">
          <Card description="A high-quality solution for a beautiful startup website." />
          <span className="Verticalline"></span>
          <Card description="Startups can save money on design and code and use those savings to develop the business." />
          <span className="Verticalline"></span>
          <Card description="Startup Framework includes great form options for your startup projects." />
        </div>
      </div>
    </>
  );
}

export default App;
