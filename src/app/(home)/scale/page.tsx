import React from 'react'
import Body from "@/components/body";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scale",
};

export default function scale() {
    return (
        <Body
            imgurl="/image/2.jpg"
            altTxt="scale"
            content="缩放"
        />
    )
}
