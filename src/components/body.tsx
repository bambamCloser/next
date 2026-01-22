import React from "react";
import Image, { StaticImageData } from "next/image";

interface IProps {
  imgurl: string;
  altTxt: string;
  content: string;
}

export default function Body(props: IProps) {
  return (
    <div className="h-screen relative">
          <div className="absolute inset-0">
            <Image src={props.imgurl} alt={props.altTxt} fill style={{objectFit: "cover"}}/>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-800"></div>
            <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold">
              {props.content}
            </div>
          </div>
        </div>
  );
}