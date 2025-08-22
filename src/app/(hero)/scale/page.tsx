import React from "react";
import homeSrc from "../../../../public/scale.jpg";
import Hero from "@/components/hero";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Scale"
};
export default function Scale() {
  return (
   <Hero imgUrl={homeSrc} altTxt="Scale" context="Scale your app to infinity." />
  );
}
