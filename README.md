# Pagani Zonda R -- Cinematic Experience

An immersive, scroll-driven, cinematic web experience showcasing the
legendary Pagani Zonda R --- a track-only hypercar engineered without
compromise.

Live Website: https://zonda-cinematic-experience.vercel.app/

------------------------------------------------------------------------

## Overview

This project is a high-performance, visually rich automotive showcase
built with a scroll-controlled frame animation system and layered
cinematic storytelling.

The experience combines:

-   240-frame scroll-synced canvas animation
-   HUD-style telemetry overlays
-   Animated performance data visualization
-   Cinematic transitions and parallax effects
-   Premium typography and motion design

The goal was to create a digital hypercar exhibition --- not just a
website.

------------------------------------------------------------------------

## About the Pagani Zonda R

The Pagani Zonda R is an extreme, track-only supercar manufactured by
the Italian firm Pagani. Debuted in 2007, it was designed without
road-legal constraints and built as a pure expression of performance.

### Key Specifications

-   Engine: 6.0L Mercedes-AMG M120 V12\
-   Power: 750 HP (559 kW)\
-   Torque: 710 Nm\
-   Transmission: 6-speed sequential (20ms shifts)\
-   Weight: \~1,070 kg\
-   0--100 km/h: Under 3 seconds\
-   Top Speed: 350+ km/h\
-   Production: 10--15 units\
-   Nürburgring Record (2010): 6:47 lap time

------------------------------------------------------------------------

## Tech Stack

-   Next.js 14 (App Router, TypeScript)
-   Tailwind CSS v4
-   Framer Motion
-   HTML5 Canvas (Scroll-synced frame animation)
-   Vercel (Deployment)

------------------------------------------------------------------------

## Core Features

### Scroll-Controlled Frame Animation

240 high-resolution frames rendered via HTML5 Canvas and synchronized
with scroll progress using Framer Motion.

### Cinematic Section Transitions

Smooth fade-to-black effects, lighting tone shifts, and layered parallax
movement.

### Telemetry-Style UI

Dynamic animated performance data, radial meters, counters, and
precision-styled instrumentation overlays.

### Performance Intelligence

Animated horsepower curves, torque meters, and dynamic numeric counters.

### Responsive & Optimized

-   Retina / High-DPI canvas rendering
-   Image preloading
-   GPU-accelerated animations
-   Smooth 60fps scroll performance

------------------------------------------------------------------------

## Project Structure

    app/
      layout.tsx
      page.tsx
      globals.css

    components/
      Navbar.tsx
      ZondaScrollCanvas.tsx
      ZondaExperience.tsx
      SpecsGrid.tsx
      Gallery.tsx
      Footer.tsx

    data/
      carData.ts

    public/
      PaganiFrames/
      images/

------------------------------------------------------------------------

## Installation

Clone the repository:

    git clone <your-repo-url>
    cd zonda-cinematic-experience

Install dependencies:

    npm install

Run development server:

    npm run dev

Build for production:

    npm run build

------------------------------------------------------------------------

## Design Philosophy

This project focuses on:

-   Mechanical precision in animation timing
-   Data-driven storytelling
-   Cinematic pacing
-   Minimal yet aggressive visual language
-   Performance-first engineering

It aims to feel like interacting with a €1.5M track weapon --- not
browsing a webpage.

------------------------------------------------------------------------

## Future Enhancements

-   3D model integration (Three.js)
-   Advanced lighting transitions
-   Ambient audio experience
-   Expanded performance telemetry dashboard

------------------------------------------------------------------------

## License

This project is for educational and portfolio purposes only. Pagani and
Zonda R trademarks belong to their respective owners.
