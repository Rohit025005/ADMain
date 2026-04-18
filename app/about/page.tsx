import AboutContent from "./AboutContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Accurate Devices - established April 2017, specializing in flow measurement, conductivity, and pH measurement instruments for industrial applications.",
};

export default function AboutPage() {
  return <AboutContent />;
}
