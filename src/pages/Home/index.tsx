/**
 * @fileoverview HomePage — main landing page view assembling all 15 sections in order.
 */

import Hero from "./Hero";
import About from "./About";
import Journey from "./Journey";
import Education from "./Education";
import Experience from "./Experience";
import WhatIDo from "./WhatIDo";
import WhyProgramming from "./WhyProgramming";
import Philosophy from "./Philosophy";
import HowITeach from "./HowITeach";
import WhatLearn from "./WhatLearn";
import Proof from "./Proof";
import TrialCTA from "./TrialCTA";
import Booking from "./Booking";
import FAQ from "./FAQ";

/**
 * HomePage component.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Journey />
      <Education />
      <Experience />
      <WhatIDo />
      <WhyProgramming />
      <Philosophy />
      <HowITeach />
      <WhatLearn />
      <Proof />
      <TrialCTA />
      <Booking />
      <FAQ />
    </>
  );
}
