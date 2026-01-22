import React from 'react'
import Body from "@/components/body";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reliability",
};

export default function reliability() {
  return (
    <Body
      imgurl="/image/3.jpg"
      altTxt="reliability"
      content="可靠性"
    />
  )
}
