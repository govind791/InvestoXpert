
# InvestoXpert – Frontend Development Assignment

A responsive real estate homepage developed using Next.js, TypeScript, and Tailwind CSS, based on the provided InvestoXpert Figma design.

## Project Overview

This project recreates the InvestoXpert homepage with a focus on visual accuracy, responsive design, reusable components, code quality, and modern frontend development practices.

## Tech Stack

- Next.js – React framework
- React – Component-based UI development
- TypeScript – Type safety and maintainability
- JavaScript – Interactive functionality
- Tailwind CSS – Styling and responsive layouts
- Lucide React – Icons
- Git and GitHub – Version control

## Homepage Sections

- Hero Section and Property Search
- Trusted Developers
- Featured Projects
- Explore Real Estate Markets
- Market Intelligence
- Awards and Recognition
- Free Consultation
- Why InvestoXpert
- Our Presence
- Video Testimonials
- Past Events
- Investment Journey
- Core Values
- Connect With Us
- Frequently Asked Questions
- Footer

## Getting Started

### Prerequisites

- Node.js 20.9 or later, subject to the installed Next.js version
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/govind791/InvestoXpert.git
```

Navigate to the project directory:

```bash
cd InvestoXpert
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm run start
```

### TypeScript Validation

```bash
npx tsc --noEmit
```

## Project Structure

```text
investoxpert/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── home/
│   ├── layout/
│   └── ui/
├── data/
├── types/
├── public/
│   ├── images/
│   └── logos/
├── package.json
├── tsconfig.json
└── README.md
```

## Implementation Approach

The homepage is divided into independent, reusable components. Each major section has its own component to improve readability, maintainability, and scalability.

The provided Figma design was used as the reference for typography, spacing, colors, images, cards, and section layouts.

Tailwind CSS responsive breakpoints, CSS Grid, and Flexbox are used to adapt the layout across desktop, tablet, and mobile screen sizes.

Next.js Image components are used for image rendering and optimization.

TypeScript is used to improve code reliability and detect potential type-related errors during development.

## Understanding of Server-Side Rendering (SSR)

Server-Side Rendering is a rendering technique in which HTML is generated on the server for an incoming request and delivered to the browser.

Benefits of SSR include:

- Improved initial content visibility
- Better search engine accessibility
- Reduced dependence on client-side rendering
- Support for request-specific dynamic content

In Next.js, Server Components are the default when using the App Router. They allow components to execute on the server without sending their component JavaScript to the browser.

Server Components and SSR are related but are not identical. Next.js can also pre-render pages at build time using Static Site Generation.

Since this homepage primarily contains static content, static pre-rendering is appropriate. Request-time SSR can be introduced when dynamic property listings, personalized recommendations, or request-specific data are required.

## Understanding of Next.js App Router

The App Router is a file-system-based routing system introduced in Next.js 13.

This project uses the App Router through the app directory.

- app/page.tsx defines the homepage route.
- app/layout.tsx defines the shared root layout.
- app/globals.css contains global styling.

Server Components are used for sections that do not require browser-side interactivity.

Client Components are used where React state and event handlers are required, such as FAQ accordions and interactive carousels.

The "use client" directive establishes a client component boundary.

This approach keeps interactive functionality separate from static content and helps minimize unnecessary client-side JavaScript.

## Responsive Design

The homepage is designed to support:

- Desktop devices
- Tablet devices
- Mobile devices

Responsive grids, flexible image containers, adaptive typography, and Tailwind CSS breakpoints are used throughout the implementation.

## Current Scope

This assignment focuses on frontend homepage implementation.

Backend integration, appointment booking services, additional navigation pages, and dynamic property APIs are outside the current implementation scope.

## Design Reference

[Figma – InvestoXpert Final](https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1)

## GitHub Repository

https://github.com/govind791/InvestoXpert

## Author

Jay Govind Kumar

Developed as part of the InvestoXpert technical round frontend development assignment.
