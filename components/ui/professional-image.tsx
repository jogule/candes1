import React from 'react';
import { cn } from '@/lib/utils';

interface ProfessionalImageProps {
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  unsplashId?: string;
  unsplashKeywords?: string;
  priority?: boolean;
  sizes?: string;
}

export function ProfessionalImage({
  src,
  alt,
  width = 800,
  height = 600,
  className,
  unsplashId,
  unsplashKeywords,
  priority = false,
  sizes = "100vw",
}: ProfessionalImageProps) {
  // Generate Unsplash URL if unsplashId or keywords provided
  const getImageSrc = () => {
    if (src) return src;
    
    if (unsplashId) {
      return `https://images.unsplash.com/${unsplashId}?w=${width}&h=${height}&fit=crop&crop=faces,center&auto=format&q=75`;
    }
    
    if (unsplashKeywords) {
      return `https://source.unsplash.com/${width}x${height}/?${unsplashKeywords}`;
    }
    
    // Fallback to professional placeholder
    return `https://picsum.photos/${width}/${height}?random=${Math.floor(Math.random() * 1000)}`;
  };

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <img
        src={getImageSrc()}
        alt={alt}
        width={width}
        height={height}
        className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
        loading={priority ? "eager" : "lazy"}
        sizes={sizes}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
    </div>
  );
}

// Curated professional tech images from Unsplash
export const TechImages = {
  // Team collaboration and engineering
  teamCollaboration: "photo-1522071820081-009f0129c71c", // Team working together
  engineersWorking: "photo-1531482615713-2afd69097998", // Engineers at work
  codingTeam: "photo-1553877522-43269d4ea984", // Team coding together
  officeSpace: "photo-1497366216548-37526070297c", // Modern office
  
  // Technology and innovation
  serverRoom: "photo-1518709268805-4e9042af2176", // Data center
  laptopCode: "photo-1461749280684-dccba630e2f6", // Laptop with code
  digitalTransformation: "photo-1451187580459-43490279c0fa", // Digital/tech abstract
  cloudComputing: "photo-1544197150-b99a580bb7a8", // Cloud/network visualization
  
  // Business and consulting
  businessMeeting: "photo-1560472354-b33ff0c44a43", // Professional meeting
  consultation: "photo-1556761175-b413da4baf72", // Consultation scene
  presentation: "photo-1552664730-d307ca884978", // Business presentation
  strategy: "photo-1454165804606-c3d57bc86b40", // Strategy planning
  
  // Abstract/backgrounds
  abstractTech: "photo-1518709268805-4e9042af2176", // Tech abstract
  networkLines: "photo-1558494949-ef010cbdcc31", // Network visualization
  circuit: "photo-1518709268805-4e9042af2176", // Circuit board
};

// Predefined image configurations for common use cases
export const ImageConfigs = {
  hero: {
    width: 1200,
    height: 800,
    className: "rounded-2xl shadow-2xl",
  },
  card: {
    width: 400,
    height: 300,
    className: "rounded-xl",
  },
  avatar: {
    width: 100,
    height: 100,
    className: "rounded-full",
  },
  testimonial: {
    width: 80,
    height: 80,
    className: "rounded-full ring-2 ring-white/20",
  },
};
