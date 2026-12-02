"use client";

import Image, { type ImageLoaderProps } from "next/image";

const stickers = {
  boy: { asset: "Boy", version: 1796202608, width: 700, height: 900 },
  fruitBucket: { asset: "Fruit_bucket", version: 1796202607, width: 500, height: 500 },
  citrus: { asset: "Citrus_fruits", version: 1796202607, width: 500, height: 500 },
  juiceMaker: { asset: "Indian_woman_pouring_citrus_juice", version: 1796202607, width: 500, height: 750 },
  girlTwo: { asset: "Girl_02", version: 1796202607, width: 700, height: 900 },
  girl: { asset: "Girl", version: 1796202607, width: 700, height: 900 },
  shakeMaker: { asset: "Mango_Shake_Making", version: 1796202607, width: 500, height: 750 },
  juiceGlass: { asset: "Juice_glass", version: 1796202606, width: 700, height: 900 },
  shakeGlass: { asset: "Shake_glass", version: 1796202605, width: 700, height: 900 },
  shop: { asset: "Juice_shop", version: 1796202605, width: 700, height: 400 },
  apple: { asset: "Sliced_apple", version: 1796202605, width: 700, height: 400 },
  juice: { asset: "Juice", version: 1796202605, width: 700, height: 900 },
  train: { asset: "Train", version: 1796202605, width: 700, height: 400 },
} as const;

function cloudinaryStickerLoader({ src, width }: ImageLoaderProps) {
  return src.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}

/** Supplied transparent artwork, served at the size needed for its placement. */
export function JunctionSticker({ name, className = "", sizes = "(max-width: 700px) 100px, 180px", eager = false }: {
  name: keyof typeof stickers;
  className?: string;
  sizes?: string;
  eager?: boolean;
}) {
  const sticker = stickers[name];
  return <Image
    className={`junction-sticker ${className}`}
    src={`https://res.cloudinary.com/l5vaptox/image/upload/v${sticker.version}/${sticker.asset}.png`}
    loader={cloudinaryStickerLoader}
    width={sticker.width}
    height={sticker.height}
    sizes={sizes}
    alt=""
    aria-hidden="true"
    draggable={false}
    loading={eager ? "eager" : "lazy"}
  />;
}
