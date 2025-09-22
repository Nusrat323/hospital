export default function Gallery() {
    const images = [
      "https://i.ibb.co.com/tpk5d2Z2/image1.jpg",
      "https://i.ibb.co.com/JRPQV4Hw/image3.jpg",
      "https://i.ibb.co.com/BKQ1WW9K/image4.jpg",
      "https://i.ibb.co.com/VpSxBDsD/image5.jpg",
      "https://i.ibb.co.com/C5wNGS4L/image6.jpg",
      "https://i.ibb.co.com/wF80qmMz/image7.jpg",
      "https://i.ibb.co.com/KpLDdc4j/image8.jpg",
      "https://i.ibb.co.com/pv0Cm12m/image9.jpg",
      "https://i.ibb.co.com/W4bx2sgY/image10.jpg",
    ];
  
    return (
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-red-600 mb-16">
             Gallery
          </h2>
  
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((src, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105"
              >
                <img
                  src={src}
                  alt={`Gallery Image ${index + 1}`}
                  className="w-full h-64 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  