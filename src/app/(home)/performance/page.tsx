import React from 'react'
import Body from "@/components/body";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Performance",
};

export default function performance() {
  return (
    <Body
      imgurl="/image/4.jpg"
      altTxt="performance"
      content="性能"
    />
  )
}
