import React from "react";

const MoboGobblerPageage = () => {
  const handleCheckout = () => {
    // Redirect to the Stripe payment page
    window.location.href = "https://buy.stripe.com/5kAdRd9kv1M94MgaEE";
  };

  return (
    <div>
      {/* Main Section with Video Background */}
      <section className="flat-pages-title-home2 relative">
        {/* Video Background */}
        <div className="video-container relative w-full h-screen">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster= "/assets/yourvdeo.jpg"
            className="w-full h-full object-cover absolute top-0 left-0"
            style={{ pointerEvents: "none" }}
          >
            <source src="/assets/your-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

    {/* Mobo Gobbler Text and Button Section */}
<section className="absolute top-0 left-0 w-full h-screen flex items-center justify-center text-center px-8">
  <div className="text-white p-8">  {/* Removed bg-black bg-opacity-50 and rounded-lg */}
    {/* Logo Image */}
    <img src="/assets/logo.png" alt="Mobo Gobbler Logo" className="mx-auto mb-4 w-40 h-auto" />
    
    <h2 className="text-4xl font-bold mb-6">LANDCHAIN</h2>
    <p className="text-xl mb-6 leading-relaxed"></p>

    {/* Buy Land Button */}
    <div className="mt-8">
      <button
        onClick={handleCheckout}
        className="px-6 py-3 bg-green-800 text-white rounded-lg text-lg"
      >
        Buy Land
      </button>
    </div>
  </div>
</section>
      {/* Showcase Videos Section */}
      <section className="w-full bg-gray-900 text-white py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold">LANDCHAIN</h2>
          <p className="text-xl">WHERE LAND MEETS BLOCKCHAIN</p>
        </div>

        {/* Flexbox Row for Videos (Horizontal Layout) */}
        <div className="flex space-x-12 overflow-x-auto px-12">
          {/* Video 1 */}
          <div className="video-container">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover rounded-lg" 
              style={{ pointerEvents: "none" }}
            >
              <source src="/assets/decoyproduct.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <p className="text-white mt-4">LANDCHAIN</p>
          </div>

          {/* Video 2 */}
          <div className="video-container">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover rounded-lg" 
              style={{ pointerEvents: "none" }}
            >
              <source src="/assets/showcase-video3.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <p className="text-white mt-4"></p>
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="w-full bg-gray-900 text-white py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold">Gallery</h2>
          <p className="text-xl font-semibold">🌱 Why Invest in Blockchain Land?!</p>
          <p className="text-left">
            The Future of Farming, Conservation, and Wealth is Here.
            
Rural land has always been the backbone of human survival — it feeds our families, sustains wildlife, and creates generational wealth. But until now, investing in farmland, hunting ground, or conservation projects was limited to the few who could afford massive tracts of property.
Blockchain changes everything.Through tokenized land ownership, you can invest in real, tangible acres of farmland, forests, and rural conservation areas — all tracked and secured on the blockchain. That means transparency, security, and liquidity that traditional land ownership can’t touch.
            <br /><br />
            🌾 Farming & Agriculture
	•	Invest directly into working farmland that produces crops, cattle, and renewable resources.
	•	Be part of the global food supply chain while also profiting from the demand for agricultural land.
	•	Farmers get access to more capital, while investors get a share in the returns — it’s a win-win.
            <br /><br />
          🦌 Hunting & Recreation
	•	Own a stake in hunting grounds and wildlife preserves.
	•	As demand for recreational land grows, your blockchain-backed stake grows in value too.
	•	Turn your love for the outdoors into a long-term, appreciating investment.
            <br /><br />
          🌍 Conservation & Sustainability
	•	Support conservation by funding reforestation, wetland restoration, and wildlife habitat protection.
	•	Every acre on the blockchain has proof of ownership, usage, and impact.
	•	Investors can track how their money is being used — transparency that drives trust.
            <br /><br />
            💸 Why Blockchain Land Beats Traditional Land Investment
	•	Fractional Ownership: Buy in for as little or as much as you want. No need for millions to own rural property.
	•	Liquidity: Unlike traditional land, tokenized ownership can be bought, sold, or traded instantly.
	•	Security: Every transaction is on-chain, tamper-proof, and verifiable.
	•	Community Impact: Support farmers, local economies, and conservation efforts while building your own portfolio.
            <br /><br />
            🚀 The Best of Both Worlds
Land is one of the oldest, most stable assets on Earth. Blockchain is the newest, fastest-growing financial frontier. Together, they create the ultimate investment opportunity — secure, transparent, profitable, and impactful.
Rural land on the blockchain isn’t just the future — it’s happening now. Don’t just invest in property. Invest in purpose.
          </p>
        </div>

        {/* Image Grid with 5 images across */}
        <div className="grid grid-cols-5 gap-8 px-8">
          {[...Array(30).keys()].map((index) => (
            <div className="image-container" key={index}>
              <img
                src={`/assets/image${index + 1}.jpg`}
                alt={`Mobo Gobbler Image ${index + 1}`}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="w-full bg-gray-900 text-white text-center py-4 mt-auto">
        <p>&copy; 2025 Mobo Gobbler. All rights reserved.</p>
        <p>
          <a href="/terms" className="text-green-800 hover:underline">
            Terms of Service
          </a>
          {" | "}
          <a href="/privacy" className="text-green-800 hover:underline">
            Privacy Policy
          </a>
        </p>
      </footer>
    </div>
  );
};

export default MoboGobblerPage;
