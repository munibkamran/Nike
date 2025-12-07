import React from "react";
import Hero from "./Hero-Section/Hero";
import OurPopular_prdoduct from "./OurPopular_prdoduct";
import SQualitySection from "./SuperQuality/SQualitySection";
import Services from "./Services/Services";
import SpecialOffer from "./SpecialOffer/SpecialOffer";
import OurCustomer from "./OurCustomer/OurCustomer";
import PageWrapper from "./Animated/PageWrapper";

const Home = () => {
  return (
    <>
      <PageWrapper>
        <Hero />
        <OurPopular_prdoduct />
        <SQualitySection />
        <Services />
        <SpecialOffer />
        <OurCustomer />
      </PageWrapper>
    </>
  );
};

export default Home;
