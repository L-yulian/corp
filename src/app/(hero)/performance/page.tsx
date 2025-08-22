import React from "react";
import homeSrc from "../../../../public/performance.jpeg";
import Hero from "@/components/hero";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Performance"
};

export default function Performance() {
  return (
   <Hero imgUrl={homeSrc} altTxt="Performance" context="We serve high performance application." />
  );
}
