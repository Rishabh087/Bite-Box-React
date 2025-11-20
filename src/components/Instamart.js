
import { useState } from "react";
const Section = ({ title, description, isVisible, setIsVisible }) => {
  return (
    <div className="border border-slate-400 bg-gray-700 rounded-lg p-4 mb-4 shadow-lg">
      <div className="flex justify-between items-center cursor-pointer" onClick={setIsVisible}>
        <h3 className="font-semibold text-xl text-orange-300">{title}</h3>
        <button className="text-sm text-green-400 underline hover:text-green-500 transition">
          {isVisible ? "Hide" : "Show"}
        </button>
      </div>
      {isVisible && <p className="mt-3 text-gray-300 text-base leading-relaxed">{description}</p>}
    </div>
  );
};

const Instamart = () => {

  const [visibleSection, setVisibleSection] = useState(null);

  return (
    <div className="flex flex-col items-center py-12 px-4 bg-slate-300 min-h-[70vh]">
      <div className="w-full max-w-3xl bg-slate-400 rounded-xl shadow-2xl p-8 md:p-10 border border-orange-400">

        <h1 className="text-2xl font-bold text-black mb-6 text-center border-b-2 border-black pb-4">
          Instamart: 10 Minute Delivery
        </h1>

        <p className="text-black leading-relaxed text-lg mb-8 text-center">
          Instamart is Swiggy's take on instant grocery delivery, prioritizing speed and efficiency.
          This section demonstrates code splitting and lazy loading capabilities using React's `Suspense`.
          Explore the accordions below to understand its core structure and teams.
        </p>

        <div className="space-y-4">
          <Section
            title="About Instamart"
            description="Instamart focuses on ultra-fast delivery (usually under 15 minutes) of daily essentials and groceries. The service leverages a dense network of dark stores to fulfill orders quickly, minimizing travel time and maximizing efficiency in urban environments."
            isVisible={visibleSection === "about"} // Check if "about" section is visible
            setIsVisible={() => setVisibleSection(visibleSection === "about" ? null : "about")} // Toggle "about"
          />

          <Section
            title="Support Instamart"
            description="The support structure is designed for high-volume, quick-resolution inquiries typical of a logistics-heavy operation. Support channels include in-app chat and priority resolution for order issues related to speed or item quality."
            isVisible={visibleSection === "support"} // Check if "support" section is visible
            setIsVisible={() => setVisibleSection(visibleSection === "support" ? null : "support")} // Toggle "support"
          />

          <Section
            title="Team Instamart"
            description="The Instamart team includes logistics analysts, supply chain experts, full-stack engineers, and dedicated operations managers, all working in tandem to maintain the challenging 10-15 minute delivery promise."
            isVisible={visibleSection === "team"} // Check if "team" section is visible
            setIsVisible={() => setVisibleSection(visibleSection === "team" ? null : "team")} // Toggle "team"
          />
        </div>

      </div>
    </div>
  );
};

export default Instamart;