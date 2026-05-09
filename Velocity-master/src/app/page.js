import React from "react";
import Navbar from "./components/homeComponent/Navbar"; 
import Hero from "./components/homeComponent/Hero";
import SocialProof from "./components/homeComponent/SocialProof";
import AITrends from "./components/homeComponent/AITrends";
import WorkshopDeepDive from "./components/homeComponent/WorkshopDeepDive";
import SuccessStack from "./components/homeComponent/SuccessStack";
import StickyBar from "./components/homeComponent/StickyBar";
import OfferLetterShowcase from "./components/homeComponent/OfferLetterShowcase";

const page = () => {
  return (
    <div className="bg-[#030712] min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <OfferLetterShowcase/>
        <AITrends />
        <WorkshopDeepDive />
        <SuccessStack />
      </main>
      <StickyBar />
    </div>
  );
};

export default page;