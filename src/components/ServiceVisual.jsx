import React from 'react';
import { IMAGES } from '../data/images';

const IMAGE_MAP = {
  heroBanner: IMAGES.heroBanner,
  heroTruck: IMAGES.heroTruck,
  heroHighway: IMAGES.heroHighway,
  heroBranded: IMAGES.heroBranded,
  warehouseHub: IMAGES.warehouseHub,
  lastMile: IMAGES.lastMile,
  freightFleet: IMAGES.heroTruck,
};

/**
 * Clean static service photography renderer.
 */
export default function ServiceVisual({
  imageKey,
  alt,
  className = 'aspect-[16/11] w-full rounded-2xl object-cover',
}) {
  const src = IMAGE_MAP[imageKey] || IMAGES.heroHighway;
  return <img src={src} alt={alt} loading="lazy" className={className} />;
}
