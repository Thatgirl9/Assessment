import "./components.css";
import Icon from "../assets/iconOrange.png";
const Hero = () => {
  return (
    <div className="hero-section min-h-screen w-full flex justify-between flex-col">
      <header className="p-3">
        <h2 className="text-bg-01 flex gap-1 items-center text-2xl">
          <span>
            <img src={Icon} alt="The Creative Space Icon" />
          </span>
          <span>The Creative Space</span>
        </h2>
      </header>

      <div className="text-bg-01 flex flex-col h-full mb-10 gap-4 px-7 justify-center items-center">
        <p className="italic text-2xl text-center font-medium text-primary">
          Where Ideas
          <span className="bg-bg-01 text-black p-2 -skew-4 inline-block mx-2">
            Come
          </span>
          to Life
        </p>
        <h2 className="font-medium text-2xl w-full sm:w-[35ch] text-center">
          Your creativity deserves the right space. Discover and book
          top-quality studios tailored to you.
        </h2>
      </div>
    </div>
  );
};

export default Hero;
