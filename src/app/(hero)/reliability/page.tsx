import React from "react";
import homeSrc from "../../../../public/reliability.jpeg";
import Hero from "@/components/hero";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reliability"
};
export default function Reliability() {
  return (
   <Hero imgUrl={homeSrc} altTxt="Reliability" context="Super high reliability hosting." />
  );
}
