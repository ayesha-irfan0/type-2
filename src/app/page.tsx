import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main>
      {/* Hero Section */}
      <div className="relative w-full h-[75vh]">
        <Image
          src="/coffee-hero.jpg"
          alt="Coffee beans and cup"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Brewed to <span className="text-amber-400">Perfection</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed">
            Freshly roasted beans, handcrafted coffee,  
            and cozy vibes — welcome to <span className="font-semibold">Brew Haven</span>.
          </p>
        </div>
      </div>

      {/* Info Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-amber-700">
          Why Our Coffee?
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          We source the finest beans, roast them with care,  
          and craft every cup with passion. At Brew Haven,  
          coffee is more than a drink — it’s an experience.
        </p>
      </section>
    </main>
  );
};

export default Home;
