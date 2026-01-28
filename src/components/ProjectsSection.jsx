import youtubeClone from "../assets/youTube-clone.png";
import kaltak from "../assets/kal-tak.png";
import Pokegame from "../assets/Pokegame.png";
import qoutesapp from "../assets/qoutesapp.png";
import weatherApp from "../assets/weatherApp.png";
import feedbackApp from "../assets/feedbackApp.png";
import Eduverse from "../assets/Eduverse.png";

const ProjectsSection = () => {
  return (
    <section id="projects" className="p-10 bg-black min-h-screen">
      {/* Heading */}
      <div className="flex items-center mb-10">
        <div className="flex-grow border-t-4 border-purple-500"></div>
        <h1 className="px-4 text-3xl text-center text-white font-bold">Projects</h1>
        <div className="flex-grow border-t-4 border-purple-500"></div>
      </div>

      <div className="flex flex-wrap justify-center gap-6">

        {/* Card 1 */}
        <div className="w-[300px] sm:w-[250px] md:w-[280px] bg-[#8D5F8C] rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
          <img
            src={youtubeClone}
            alt="YouTube Clone"
            className="w-full p-2 rounded-sm h-[200px] object-cover"
          />
          <div className="p-4">
            <h1 className="text-xl font-bold text-white">YouTube Clone</h1>
            <p className="text-sm bg-white text-black px-2 py-1 rounded-md inline-block my-2">
              Video Streaming App
            </p>
            <a
              href="https://youtube-clone-nine-tawny.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full py-2 bg-pink-600 hover:bg-pink-800 rounded-md font-bold">
                View Live →
              </button>
            </a>
          </div>
        </div>

        {/* Card 2 */}
        <div className="w-[300px] sm:w-[250px] md:w-[280px] bg-purple-900 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
          <img
            src={kaltak}
            alt="kal tak"
            className="w-full p-2 h-[200px] object-cover"
          />
          <div className="p-4">
            <h1 className="text-xl font-bold text-white">kaltak</h1>
            <p className="text-sm bg-white text-black px-2 py-1 rounded-md inline-block my-2">
             News Application
            </p>
            <a
              href="https://kal-tak-ruddy.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full py-2 bg-pink-600 hover:bg-pink-800 rounded-md font-bold">
                View Live →
              </button>
            </a>
          </div>
        </div>

        {/* Card 3 */}
        <div className="w-[300px] sm:w-[250px] md:w-[280px] bg-[#7A85C1] rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
          <img
            src={Pokegame}
            alt="Pokegame"
            className="w-full p-2 h-[200px] object-cover"
          />
          <div className="p-4">
            <h1 className="text-xl font-bold text-white">Pokegame</h1>
            <p className="text-sm bg-white text-black px-2 py-1 rounded-md inline-block my-2">
              Fun Game App
            </p>
            <a
              href="https://pokegame-ashy.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full py-2 bg-pink-600 hover:bg-pink-800 rounded-md font-bold">
                View Live →
              </button>
            </a>
          </div>
        </div>

        {/* Card 4 */}
        <div className="w-[300px] sm:w-[250px] md:w-[280px] bg-[#96A78D] rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
          <img
            src={qoutesapp}
            alt="qoutesapp"
            className="w-full p-2 h-[200px] object-cover"
          />
          <div className="p-4">
            <h1 className="text-xl font-bold text-white">Qoutes App</h1>
            <p className="text-sm bg-white text-black px-2 py-1 rounded-md inline-block my-2">
              Quotes Generator
            </p>
            <a
              href="https://anijajamra.github.io/quotes/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full py-2 bg-pink-600 hover:bg-pink-800 rounded-md font-bold">
                View Live →
              </button>
            </a>
          </div>
        </div>

        {/* Card 5 */}
        <div className="w-[300px] sm:w-[250px] md:w-[280px] bg-[#96A78D] rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
          <img
            src={weatherApp}
            alt="WeatherApp"
            className="w-full p-2 h-[200px] object-cover"
          />
          <div className="p-4">
            <h1 className="text-xl font-bold text-white">Weather App</h1>
            <p className="text-sm bg-white text-black px-2 py-1 rounded-md inline-block my-2">
             Weather Forecast
            </p>
            <a
              href="https://anijajamra.github.io/weather-app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full py-2 bg-pink-600 hover:bg-pink-800 rounded-md font-bold">
                View Live →
              </button>
            </a>
          </div>
        </div>

        {/* Card 6 */}
        <div className="w-[300px] sm:w-[250px] md:w-[280px] bg-[#8D5F8C] rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
          <img
            src={feedbackApp}
            alt="FeedbackApp"
            className="w-full p-2 h-[200px] object-cover"
          />
          <div className="p-4">
            <h1 className="text-xl font-bold text-white">Feedback App</h1>
            <p className="text-sm bg-white text-black px-2 py-1 rounded-md inline-block my-2">
            CRUD Application
            </p>
            <a
              href="https://anijajamra.github.io/Feedback-App/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full py-2 bg-pink-600 hover:bg-pink-800 rounded-md font-bold">
                View Live →
              </button>
            </a>
          </div>
        </div>

        {/* Card 7 */}
        <div className="w-[300px] sm:w-[250px] md:w-[280px] bg-[#7A85C1] rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
          <img
            src={Eduverse}
            alt="Eduverse"
            className="w-full p-2 h-[200px] object-cover"
          />
          <div className="p-4">
            <h1 className="text-xl font-bold text-white">Eduverse</h1>
            <p className="text-sm bg-white text-black px-2 py-1 rounded-md inline-block my-2">
              Education Platform
            </p>
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full py-2 bg-pink-600 hover:bg-pink-800 rounded-md font-bold">
                View Live →
              </button>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
