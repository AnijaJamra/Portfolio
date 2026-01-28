import profileImg from "../assets/transprent-profile.png";

const HeroSection = () => {
  return (
    <section
      id="hero-sec"
      className="flex flex-col md:flex-row items-center pt-[80px]"
    >
      {/* Text Section */}
      <div className="w-full md:w-1/2 px-4 md:px-10 py-6 flex flex-col gap-4">
        <h1
          className="
            text-3xl
            sm:text-4xl
            md:text-4xl
            lg:text-6xl
            leading-tight
          "
        >
          Hi! I am{" "}
          <span className="text-[rgb(87,78,192)] font-bold">
            Anija Jamra
          </span>
        </h1>

        <h2 className="text-xl md:text-2xl">
          <span className="text-[rgb(87,78,192)] font-bold">
            Full Stack
          </span>{" "}
          Developer
        </h2>

        <button
          className="
            w-full 
            bg-[rgb(87,78,192)]
            hover:bg-[rgb(36,31,89)]
            transition-all
            py-3 px-6
            rounded-md
            font-bold
            text-center
          "
        >
          Contact Now →
        </button>
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center py-4">
        <img
          src={profileImg}
          alt="Profile"
          className="w-[180px] sm:w-[220px] md:w-[75%]"
        />
      </div>
    </section>
  );
};

export default HeroSection;
