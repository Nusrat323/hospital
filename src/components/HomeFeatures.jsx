import { FaUserMd, FaHospitalAlt, FaAmbulance } from "react-icons/fa";

export default function HomeFeatures() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-red-600 mb-16">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          
          <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="flex justify-center mb-4 text-red-600 text-5xl">
              <FaUserMd />
            </div>
            <h3 className="text-2xl font-bold text-red-600 mb-4">Experienced Doctors</h3>
            <p className="text-gray-700 text-base md:text-lg">
              Our team of highly qualified specialists ensures the best care for every patient.
            </p>
          </div>

         
          <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="flex justify-center mb-4 text-red-600 text-5xl">
              <FaHospitalAlt />
            </div>
            <h3 className="text-2xl font-bold text-red-600 mb-4">Modern Facilities</h3>
            <p className="text-gray-700 text-base md:text-lg">
              State-of-the-art medical equipment and patient-centered care guarantee top-notch outcomes.
            </p>
          </div>

          
          <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="flex justify-center mb-4 text-red-600 text-5xl">
              <FaAmbulance />
            </div>
            <h3 className="text-2xl font-bold text-red-600 mb-4">24/7 Emergency Services</h3>
            <p className="text-gray-700 text-base md:text-lg">
              Round-the-clock emergency care with skilled professionals and advanced medical equipment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
