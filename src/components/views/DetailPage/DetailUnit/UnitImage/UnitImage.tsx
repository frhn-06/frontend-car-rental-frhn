"use client"
import { cls } from "@/utils/cls";
import Image from "next/image";
import { useState } from "react";

type Props = {
  image: string;
  images: string[] | [];
}
const UnitImage = (props: Props) => {
  const {
    image,
    images
  } = props;

  const allImages = [
    image,
    ...images
  ]

  const [indexActiveImage, setIndexActiveImage] = useState(0);

  const onSelectImage = (i: number) => {
    setIndexActiveImage(i)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="w-full overflow-hidden rounded-b-xl md:rounded-xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${indexActiveImage * 100}%)`
          }}
        >
          {allImages.map((img, i) => (
            <div
              key={i}
              className="relative w-full shrink-0 aspect-4/3" 
            >
              <Image
                src={`${img}`}
                alt={`image-${i++}`}
                width={720}
                height={720}
                priority={i === 0}
                className="w-full aspect-4/3 object-center object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <div className="flex gap-2 pb-2">
          {allImages.map((img, i) => (
            <div 
              key={i} 
              className="relative w-34 md:w-40 shrink-0 aspect-4/3 cursor-pointer rounded-sm overflow-hidden"
              onClick={() => onSelectImage(i)}
            >
              <Image 
                src={`${img}`}
                alt={`image-${i}`}
                width={360}
                height={360}
                className="w-full aspect-4/3 object-center object-cover"
              />

              <div 
                className={cls("absolute inset-0 bg-black/50 opacity-0", indexActiveImage === i && "opacity-100")}
                style={{
                  transition: "0.5s ease-in-out"
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default UnitImage