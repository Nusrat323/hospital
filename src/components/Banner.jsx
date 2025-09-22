import { Link } from "react-router-dom";

export default function Banner() {
  return (
    <div className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
      
      <div className="absolute inset-0 bg-[url('https://i.ibb.co/6RbLX4XN/afroza.jpg')] bg-cover bg-center"></div>

      
      <div className="absolute inset-0 bg-black/40"></div>

      
      <div className="relative z-10 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-red-600 drop-shadow-lg">
          Afroza Begum
        </h1>
        <h2 className="text-2xl md:text-4xl font-semibold text-white drop-shadow-md mt-2">
          General Hospital
        </h2>
        <p className="mt-4 text-white text-lg max-w-2xl mx-auto drop-shadow-sm">
          Providing compassionate care and modern medical services for your family’s health and wellbeing.
        </p>
        <div className="mt-6 flex justify-center">
          <Link to="/about">
            <button className="btn btn-outline btn-error px-6 text-white border-white hover:bg-red-600 hover:border-red-600">
              Learn More
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
