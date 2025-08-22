import React from "react";
import homeSrc from "../../../public/home.jpeg";
import Hero from "@/components/hero";

export default function page() {
  return (
   <Hero imgUrl={homeSrc} altTxt="Home" context="Professional Cloud Hosting" />
  );
}
