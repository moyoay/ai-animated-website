"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useSpring } from "framer-motion";

import { FRAME_COUNT } from "./constants";
import { preloadImages } from "./utils";
import { LoadingScreen } from "./LoadingScreen";
import { Navigation } from "./Navigation";
import { ScrollIndicator } from "./ScrollIndicator";
import {
  HeroSection,
  WeightlessSection,
  WaveguideSection,
  NeuralSection,
  CTASection,
} from "./sections";

export default function GlassesScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring for progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Load images on mount
  useEffect(() => {
    preloadImages((progress) => {
      setLoadingProgress(progress);
    }).then((loadedImages) => {
      setImages(loadedImages);
      setIsLoaded(true);
    });
  }, []);

  // Draw frame to canvas with COVER scaling (fills entire viewport)
  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || images.length === 0) return;

      const img = images[frameIndex];
      if (!img) return;

      // Get viewport dimensions
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      // Use device pixel ratio for sharper rendering
      const dpr = window.devicePixelRatio || 1;

      canvas.width = viewportWidth * dpr;
      canvas.height = viewportHeight * dpr;
      canvas.style.width = `${viewportWidth}px`;
      canvas.style.height = `${viewportHeight}px`;

      ctx.scale(dpr, dpr);

      // Calculate dimensions to COVER canvas (fill entire viewport, may crop)
      const imgRatio = img.width / img.height;
      const canvasRatio = viewportWidth / viewportHeight;

      let drawWidth, drawHeight, drawX, drawY;

      if (imgRatio > canvasRatio) {
        // Image is wider - fit height, crop sides
        drawHeight = viewportHeight;
        drawWidth = viewportHeight * imgRatio;
        drawX = (viewportWidth - drawWidth) / 2;
        drawY = 0;
      } else {
        // Image is taller - fit width, crop top/bottom
        drawWidth = viewportWidth;
        drawHeight = viewportWidth / imgRatio;
        drawX = 0;
        drawY = (viewportHeight - drawHeight) / 2;
      }

      // Clear and draw
      ctx.fillStyle = "#0a0a0b";
      ctx.fillRect(0, 0, viewportWidth, viewportHeight);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    },
    [images]
  );

  // Subscribe to scroll progress changes
  useEffect(() => {
    if (!isLoaded) return;

    const unsubscribe = smoothProgress.on("change", (value) => {
      setCurrentProgress(value);
      const frameIndex = Math.min(
        Math.floor(value * FRAME_COUNT),
        FRAME_COUNT - 1
      );
      drawFrame(frameIndex);
    });

    // Draw initial frame
    drawFrame(0);

    return () => unsubscribe();
  }, [isLoaded, smoothProgress, drawFrame]);

  // Handle resize
  useEffect(() => {
    if (!isLoaded) return;

    const handleResize = () => {
      const frameIndex = Math.min(
        Math.floor(currentProgress * FRAME_COUNT),
        FRAME_COUNT - 1
      );
      drawFrame(frameIndex);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isLoaded, currentProgress, drawFrame]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        height: "500vh",
        backgroundColor: "#0a0a0b",
      }}
    >
      {/* Sticky container that stays in view during scroll */}
      <div
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* Loading state */}
        {!isLoaded && <LoadingScreen progress={loadingProgress} />}

        {/* Canvas - full viewport */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: isLoaded ? 1 : 0,
          }}
        />

        {/* Fixed Navigation - inside sticky container */}
        {isLoaded && <Navigation />}

        {/* Text Overlays */}
        {isLoaded && (
          <>
            <HeroSection scrollProgress={currentProgress} />
            <WeightlessSection scrollProgress={currentProgress} />
            <WaveguideSection scrollProgress={currentProgress} />
            <NeuralSection scrollProgress={currentProgress} />
            <CTASection scrollProgress={currentProgress} />
          </>
        )}

        {/* Scroll indicator */}
        {isLoaded && <ScrollIndicator visible={currentProgress < 0.1} />}
      </div>
    </div>
  );
}
