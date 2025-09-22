export default function Contact() {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="p-6 text-center bg-red-100">
          <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-2">
            Contact Afroza Begum General Hospital
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Reach out to us for appointments, inquiries, or any information you need. 
            We are here to provide the best healthcare services for you and your family.
          </p>
        </div>
  
        {/* Contact Info */}
        <div className="py-12 px-6 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white shadow-lg rounded-lg p-8 flex flex-col gap-4 hover:shadow-xl transition">
              <h2 className="text-2xl font-bold text-red-600">Address</h2>
              <p className="text-gray-700">
                0009-01, Habu Mia Road, Beutha Road, Manikganj 1800, Bangladesh
              </p>
            </div>
  
            <div className="bg-white shadow-lg rounded-lg p-8 flex flex-col gap-4 hover:shadow-xl transition">
              <h2 className="text-2xl font-bold text-red-600">Phone</h2>
              <p className="text-gray-700">01717122846</p>
              <p className="text-gray-700">01745779497</p>
            </div>
  
            <div className="bg-white shadow-lg rounded-lg p-8 flex flex-col gap-4 hover:shadow-xl transition">
              <h2 className="text-2xl font-bold text-red-600">Email</h2>
              <p className="text-gray-700">afrozabegumhospital@gmail.com</p>
            </div>
  
            <div className="bg-white shadow-lg rounded-lg p-8 flex flex-col gap-4 hover:shadow-xl transition">
              <h2 className="text-2xl font-bold text-red-600">Working Hours</h2>
              <p className="text-gray-700">Saturday - Thursday: 8:00 AM - 8:00 PM</p>
              <p className="text-gray-700">Friday: Closed</p>
            </div>
          </div>
        </div>
  
        
  
      </div>
    );
  }
  