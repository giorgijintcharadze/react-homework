import Button from "../Button/Button";
import "./Hero.css";

function Hero() {
  return (
    <>
      <section className="herosection">
        <h2>Build Your Own Site like a Lego Constructor</h2>
        <p>
          We have created a new product that will help designers, developers and
          companies create websites for their startups quickly and easily.
        </p>
        <div className="buttonBox">
          <Button />
        </div>
      </section>
    </>
  );
}

export default Hero;
