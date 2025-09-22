export default function About() {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="p-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">
            About Afroza Begum General Hospital
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Afroza Begum General Hospital is committed to providing world-class healthcare
            services with compassion and dedication. We combine experienced doctors, 
            modern facilities, and patient-centered care to ensure the best outcomes.
          </p>
        </div>
  
        {/* Chairman Section */}
        <div className="py-12 px-6 bg-white shadow-lg rounded-lg max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-semibold text-gray-800 text-center mb-6">Chairman</h2>
          <div className="text-center">
            <h3 className="text-2xl font-bold text-red-600">Dr. Abu Jafar</h3>
            <p className="text-gray-700 font-semibold mt-1">FCPS, BCS (Health)</p>
            <p className="text-gray-700 mt-2 max-w-md mx-auto">
              Our esteemed chairman, Dr. Abu Jafar, leads Afroza Begum General Hospital with 
              a vision of excellence in healthcare, ensuring modern facilities, compassionate care,
              and experienced professionals serve every patient with dedication.
            </p>
          </div>
        </div>
  
        {/* Services Section */}
        <div className="py-12 px-6">
          <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Cardiology */}
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Cardiology</h3>
              <p className="text-gray-700 mb-2">
                Advanced cardiac care with experienced cardiologists and state-of-the-art equipment.
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Heart health check-ups</li>
                <li>Angioplasty and stent procedures</li>
                <li>ECG, ECHO, and stress tests</li>
                <li>Preventive cardiac care programs</li>
              </ul>
            </div>
  
            {/* Neurology */}
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Neurology</h3>
              <p className="text-gray-700 mb-2">
                Specialized neurological care for brain and nervous system disorders.
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Stroke management and rehabilitation</li>
                <li>Epilepsy diagnosis and treatment</li>
                <li>Migraine and headache care</li>
                <li>Neurological consultations</li>
              </ul>
            </div>
  
            {/* Pediatrics */}
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Pediatrics</h3>
              <p className="text-gray-700 mb-2">
                Comprehensive child healthcare with compassionate pediatric specialists.
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Routine check-ups and immunizations</li>
                <li>Nutrition and growth monitoring</li>
                <li>Neonatal and infant care</li>
                <li>Child wellness programs</li>
              </ul>
            </div>
  
            {/* Radiology */}
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Radiology</h3>
              <p className="text-gray-700 mb-2">
                Advanced imaging facilities for accurate diagnosis.
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>CT Scan, and X-Ray services</li>
                <li>Ultrasound and Doppler imaging</li>
                <li>Fluoroscopy and mammography</li>
                <li>Expert radiologist interpretation</li>
              </ul>
            </div>
  
            {/* Laboratory */}
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Laboratory</h3>
              <p className="text-gray-700 mb-2">
                Comprehensive diagnostic services with modern lab equipment.
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Blood tests and biochemical analysis</li>
                <li>Pathology and microbiology testing</li>
                <li>Advanced diagnostic reports</li>
                <li>Timely and reliable results</li>
              </ul>
            </div>
  
            {/* Surgery */}
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Surgery</h3>
              <p className="text-gray-700 mb-2">
                Modern operation theaters with highly skilled surgeons.
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>General and specialty surgeries</li>
                <li>Minimally invasive procedures</li>
                <li>Post-operative care and rehabilitation</li>
                <li>State-of-the-art surgical technology</li>
              </ul>
            </div>
          </div>
        </div>
  
        {/* Departments Section */}
        <div className="py-12 px-6">
          <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">Departments</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Emergency</h3>
              <p className="text-gray-700">
                24/7 emergency services with advanced life-saving equipment and experienced staff.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Intensive Care</h3>
              <p className="text-gray-700">
                Critical care units equipped with modern ICU facilities and expert healthcare professionals.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Outpatient Services</h3>
              <p className="text-gray-700">
                Convenient outpatient consultations across multiple specialties with efficient scheduling.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-red-600 mb-2">Pharmacy</h3>
              <p className="text-gray-700">
                Well-stocked pharmacy providing all essential medications and prescription services.
              </p>
            </div>
          </div>
        </div>
  
        {/* Contact Section */}
        <div className="py-12 px-6 bg-gray-100">
          <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">Contact Us</h2>
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            <p className="text-gray-700 mb-4">
              Address: 0009-01, Habu Mia Road, Beutha Road, Manikganj 1800
            </p>
            <p className="text-gray-700 mb-4">
              Phone: 01717122846, 01745779497
            </p>
            <p className="text-gray-700 mb-4">
              Email: afrozabegumhospital@gmail.com
            </p>
          </div>
        </div>
  
      </div>
    );
  }
  
  
  