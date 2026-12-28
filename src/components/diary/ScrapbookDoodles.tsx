'use client';

import type { DoodleKind } from '@/config/story.manifest';

interface DoodleProps {
  kind: DoodleKind;
  className?: string;
}

export function ScrapbookDoodle({ kind, className = 'w-10 h-10' }: DoodleProps) {
  switch (kind) {
    case 'lovebirds':
      return (
        <svg viewBox="0 0 80 64" fill="none" className={className} aria-hidden="true">
          {/* Branch */}
          <path
            d="M8 46C28 42 52 42 72 47"
            stroke="#4A3224"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Left bird */}
          <path
            d="M22 43C18 35 20 26 28 26C33 26 36 30 37 35L40 36L36 39C34 43 27 45 22 43Z"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="31" cy="31" r="1.4" fill="#2D201A" />
          {/* Right bird */}
          <path
            d="M58 43C62 35 60 26 52 26C47 26 44 30 43 35L40 36L44 39C46 43 53 45 58 43Z"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="31" r="1.4" fill="#2D201A" />
          {/* Tiny floating heart between beaks */}
          <path
            d="M40 24C37 21 35 18 37 16C38.5 14.5 40 16 40 17.5C40 16 41.5 14.5 43 16C45 18 43 21 40 24Z"
            fill="#C42847"
            stroke="#2D201A"
            strokeWidth="1.3"
          />
        </svg>
      );

    case 'heartlock':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M22 26V18C22 12.5 26.5 9 32 9C37.5 9 42 12.5 42 18V26"
            stroke="#2D201A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M32 54C18 45 12 36 14 27C16 20 24 20 32 27C40 20 48 20 50 27C52 36 46 45 32 54Z"
            fill="#F9DDE2"
            stroke="#2D201A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="34" r="3" fill="#C42847" stroke="#2D201A" strokeWidth="1.5" />
          <path d="M32 37V44" stroke="#2D201A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'heartballoon':
      return (
        <svg viewBox="0 0 64 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 42C18 34 12 24 15 15C18 8 27 9 32 16C37 9 46 8 49 15C52 24 46 34 32 42Z"
            fill="#F7C9D4"
            stroke="#2D201A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M22 16C20 19 20 22 22 25"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M32 42L29 46H35L32 42Z" fill="#C42847" stroke="#2D201A" strokeWidth="1.5" />
          <path
            d="M32 46C38 52 26 57 34 64C39 68 32 73 30 77"
            stroke="#2D201A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cupidheart':
      return (
        <svg viewBox="0 0 72 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M36 50C22 41 16 32 19 23C22 16 30 16 36 23C42 16 50 16 53 23C56 32 50 41 36 50Z"
            fill="#F8D2DC"
            stroke="#2D201A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M8 46L64 14" stroke="#C42847" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M56 13L65 13.5L61 21"
            stroke="#C42847"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 44L7 41M15 42L10 49"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'wingedheart':
      return (
        <svg viewBox="0 0 84 56" fill="none" className={className} aria-hidden="true">
          {/* Left wing */}
          <path
            d="M28 28C18 18 8 18 7 24C6 29 14 31 18 31C11 33 10 38 15 40C21 41 26 37 30 33"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right wing */}
          <path
            d="M56 28C66 18 76 18 77 24C78 29 70 31 66 31C73 33 74 38 69 40C63 41 58 37 54 33"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center heart */}
          <path
            d="M42 44C32 37 28 30 30 23C32 18 38 18 42 23C46 18 52 18 54 23C56 30 52 37 42 44Z"
            fill="#E35D75"
            stroke="#2D201A"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'loveletter':
      return (
        <svg viewBox="0 0 68 56" fill="none" className={className} aria-hidden="true">
          <rect
            x="8"
            y="14"
            width="52"
            height="34"
            rx="4"
            fill="#FFF8EE"
            stroke="#2D201A"
            strokeWidth="2.2"
          />
          <path d="M9 16L34 34L59 16" stroke="#2D201A" strokeWidth="2" strokeLinejoin="round" />
          <path
            d="M34 38C29 34 27 30.5 29 28.5C30.5 27 33 28 34 30C35 28 37.5 27 39 28.5C41 30.5 39 34 34 38Z"
            fill="#C42847"
            stroke="#2D201A"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'lovecoffee':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 14C22 10 26 8 24 4M34 14C32 10 36 8 34 4"
            stroke="#8C5E44"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M14 22H44V42C44 49 38 54 29 54C20 54 14 49 14 42V22Z"
            fill="#FFF7EA"
            stroke="#2D201A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M44 26H50C53 26 55 29 55 33C55 37 53 40 50 40H44"
            stroke="#2D201A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M29 44C23 39 21 35 23 32C24.5 30 27.5 31 29 33.5C30.5 31 33.5 30 35 32C37 35 35 39 29 44Z"
            fill="#C42847"
            stroke="#2D201A"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'lovepotion':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect
            x="26"
            y="8"
            width="12"
            height="7"
            rx="2"
            fill="#D4A36A"
            stroke="#2D201A"
            strokeWidth="2"
          />
          <path
            d="M27 15V22L16 34C13 38 14 48 21 52H43C50 48 51 38 48 34L37 22V15"
            fill="#FDE4EA"
            stroke="#2D201A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M18 40C24 38 40 42 46 39"
            stroke="#C42847"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M32 48C28 45 27 42.5 28.5 41C29.7 39.8 31.3 40.5 32 42C32.7 40.5 34.3 39.8 35.5 41C37 42.5 36 45 32 48Z"
            fill="#C42847"
          />
        </svg>
      );

    case 'heartbanner':
      return (
        <svg viewBox="0 0 88 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 10C26 24 62 24 84 10"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M20 26C16 22 15 19 17 17.5C18.5 16.5 19.6 17.5 20 18.8C20.4 17.5 21.5 16.5 23 17.5C25 19 24 22 20 26Z"
            fill="#E35D75"
            stroke="#2D201A"
            strokeWidth="1.5"
          />
          <path
            d="M44 31C40 27 39 24 41 22.5C42.5 21.5 43.6 22.5 44 23.8C44.4 22.5 45.5 21.5 47 22.5C49 24 48 27 44 31Z"
            fill="#C42847"
            stroke="#2D201A"
            strokeWidth="1.5"
          />
          <path
            d="M68 26C64 22 63 19 65 17.5C66.5 16.5 67.6 17.5 68 18.8C68.4 17.5 69.5 16.5 71 17.5C73 19 72 22 68 26Z"
            fill="#E35D75"
            stroke="#2D201A"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'ringbox':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="39" r="14" stroke="#C89D58" strokeWidth="3" />
          <circle cx="32" cy="39" r="14" stroke="#2D201A" strokeWidth="1.6" />
          <polygon
            points="32,14 24,22 32,26 40,22"
            fill="#E4F2FE"
            stroke="#2D201A"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M32 6V10M18 14L21 17M46 14L43 17"
            stroke="#C89D58"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'lovechat':
      return (
        <svg viewBox="0 0 72 56" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 24C10 15 19 10 30 10C41 10 49 15 49 24C49 32 41 37 30 37C26 37 22 36 19 34L11 39L14 31C11 29 10 26.5 10 24Z"
            fill="#FFF7EA"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M30 29C25 25.5 24 22.5 26 20.5C27.5 19 29.5 20 30 21.8C30.5 20 32.5 19 34 20.5C36 22.5 35 25.5 30 29Z"
            fill="#C42847"
          />
          <path
            d="M39 38C39 33 44 29 51 29C58 29 63 33 63 38C63 43 58 46 51 46C49 46 47 45.5 45 45L41 48L42 43C40 41.5 39 40 39 38Z"
            fill="#FDE4EA"
            stroke="#2D201A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'lovecalendar':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect
            x="12"
            y="14"
            width="40"
            height="40"
            rx="5"
            fill="#FFF9F0"
            stroke="#2D201A"
            strokeWidth="2.2"
          />
          <path d="M12 24H52" stroke="#2D201A" strokeWidth="2" />
          <path
            d="M22 10V18M32 10V18M42 10V18"
            stroke="#2D201A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M32 46C25 41 23 36.5 25.5 33.5C27.5 31.2 30.5 32.2 32 35C33.5 32.2 36.5 31.2 38.5 33.5C41 36.5 39 41 32 46Z"
            fill="#C42847"
            stroke="#2D201A"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'lovecupcake':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 36H46L42 54H22L18 36Z"
            fill="#F4DFC4"
            stroke="#2D201A"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M26 36V54M32 36V54M38 36V54" stroke="#8C5E44" strokeWidth="1.4" />
          <path
            d="M15 36C14 29 21 25 25 24C26 19 38 19 39 24C43 25 50 29 49 36H15Z"
            fill="#F8D2DC"
            stroke="#2D201A"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M32 21C29 18.5 28 16 29.5 14.5C30.7 13.3 31.8 14.2 32 15.3C32.2 14.2 33.3 13.3 34.5 14.5C36 16 35 18.5 32 21Z"
            fill="#C42847"
            stroke="#2D201A"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'kiss':
      return (
        <svg viewBox="0 0 72 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 24C18 14 28 14 36 20C44 14 54 14 62 24C54 35 44 37 36 37C28 37 18 35 10 24Z"
            fill="#D93855"
            stroke="#2D201A"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M14 24C24 27 48 27 58 24"
            stroke="#2D201A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'hearttrail':
      return (
        <svg viewBox="0 0 64 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 8C44 16 46 28 30 36C16 43 20 58 34 72"
            stroke="#2D201A"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <path
            d="M32 42C27 38.5 26 35.5 28 33.5C29.5 32 31.3 33 32 34.8C32.7 33 34.5 32 36 33.5C38 35.5 37 38.5 32 42Z"
            fill="#C42847"
            stroke="#2D201A"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'hearts':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 44C14 36 10 28 13 21C16 15 22 15 26 21C30 15 36 15 39 21C42 28 38 36 24 44Z"
            fill="#E35D75"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M46 35C40 30 38 25 40 21C42 17 45.5 17 47.5 21C49.5 17 53.5 17 55 21C57 25 54 30 46 35Z"
            fill="#F6C26B"
            stroke="#2D201A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'lotus':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 14C27 24 27 36 32 45C37 36 37 24 32 14Z"
            fill="#F8D2DC"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M32 45C22 40 16 31 18 22C24 26 29 33 32 45Z"
            fill="#FDE7ED"
            stroke="#2D201A"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M32 45C42 40 48 31 46 22C40 26 35 33 32 45Z"
            fill="#FDE7ED"
            stroke="#2D201A"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M14 48C22 50 42 50 50 48"
            stroke="#C69A57"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'flute':
      return (
        <svg viewBox="0 0 72 48" fill="none" className={className} aria-hidden="true">
          <path d="M8 34L62 16" stroke="#7C5332" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="23" cy="29" r="1.4" fill="#F7EFE2" />
          <circle cx="31" cy="26.5" r="1.4" fill="#F7EFE2" />
          <circle cx="39" cy="23.8" r="1.4" fill="#F7EFE2" />
          <path
            d="M52 19C55 9 63 6 66 10C69 14 63 22 54 20"
            stroke="#2E6F5E"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="60.5" cy="13" r="2.5" fill="#C69A57" stroke="#2D201A" strokeWidth="1.3" />
        </svg>
      );

    case 'cinema':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect
            x="10"
            y="19"
            width="44"
            height="26"
            rx="4"
            fill="#FFF7EA"
            stroke="#2D201A"
            strokeWidth="2.1"
            strokeDasharray="4 2"
          />
          <path d="M21 19V45M43 19V45" stroke="#C69A57" strokeWidth="1.8" />
          <path
            d="M32 37C29 34 27.5 32 28.5 30C29.4 28.2 31.2 28.5 32 30.2C32.8 28.5 34.6 28.2 35.5 30C36.5 32 35 34 32 37Z"
            fill="#C42847"
          />
        </svg>
      );

    case 'alta':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="11" fill="#F9DDE2" stroke="#C42847" strokeWidth="2.3" />
          <circle cx="32" cy="32" r="5" fill="#C42847" />
          <path
            d="M32 12V17M32 47V52M12 32H17M47 32H52M18 18L21.5 21.5M42.5 42.5L46 46M46 18L42.5 21.5M21.5 42.5L18 46"
            stroke="#C69A57"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'gift':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect
            x="14"
            y="26"
            width="36"
            height="26"
            rx="3"
            fill="#FFF6EA"
            stroke="#2D201A"
            strokeWidth="2.2"
          />
          <path d="M12 26H52M32 26V52" stroke="#C42847" strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M32 26C25 24 20 18 23 15C26 12 31 18 32 26ZM32 26C39 24 44 18 41 15C38 12 33 18 32 26Z"
            fill="#E35D75"
            stroke="#2D201A"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ribbon':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 28C16 20 24 20 32 28C40 20 48 20 48 28C48 36 40 36 32 28C24 36 16 36 16 28Z"
            fill="#F8D2DC"
            stroke="#2D201A"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M32 29L24 48M32 29L40 48"
            stroke="#C42847"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'butterfly':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 24C24 14 12 16 14 27C16 34 25 35 32 31C39 35 48 34 50 27C52 16 40 14 32 24Z"
            fill="#F8D2DC"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M32 31C24 35 18 44 24 47C29 49 32 42 32 36C32 42 35 49 40 47C46 44 40 35 32 31Z"
            fill="#F6D89B"
            stroke="#2D201A"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M32 20V44" stroke="#2D201A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'flower':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="20" r="7" fill="#F8D2DC" stroke="#2D201A" strokeWidth="1.8" />
          <circle cx="32" cy="44" r="7" fill="#F8D2DC" stroke="#2D201A" strokeWidth="1.8" />
          <circle cx="20" cy="32" r="7" fill="#F8D2DC" stroke="#2D201A" strokeWidth="1.8" />
          <circle cx="44" cy="32" r="7" fill="#F8D2DC" stroke="#2D201A" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="6" fill="#F2BE5C" stroke="#2D201A" strokeWidth="1.9" />
        </svg>
      );

    case 'music':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 44V20L46 15V39"
            stroke="#2D201A"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="45" r="5" fill="#C42847" stroke="#2D201A" strokeWidth="1.9" />
          <circle cx="42" cy="40" r="5" fill="#C42847" stroke="#2D201A" strokeWidth="1.9" />
        </svg>
      );

    case 'sparkle':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 10L35.5 26.5L52 30L35.5 33.5L32 50L28.5 33.5L12 30L28.5 26.5L32 10Z"
            fill="#F6D89B"
            stroke="#2D201A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="16" r="2.5" fill="#C42847" />
          <circle cx="16" cy="46" r="2.5" fill="#C42847" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M22 14L24.5 22L32 24.5L24.5 27L22 35L19.5 27L12 24.5L19.5 22L22 14Z"
            fill="#F6D89B"
            stroke="#2D201A"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M44 30L46 36L52 38L46 40L44 46L42 40L36 38L42 36L44 30Z"
            fill="#E35D75"
            stroke="#2D201A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function CurvedTapArrow({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M34 40C20 37 15 26 22 11"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <path
        d="M15 16L22.5 9.5L27 18"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandDrawnArrow({
  direction = 'up-left',
  color = '#b81d3a',
  className = 'w-6 h-6',
}: {
  direction?: 'up-left' | 'up-right' | 'down-left' | 'down-right';
  color?: string;
  className?: string;
}) {
  const rotation =
    direction === 'up-left'
      ? 'rotate-0'
      : direction === 'up-right'
        ? 'scale-x-[-1]'
        : direction === 'down-left'
          ? 'scale-y-[-1]'
          : 'scale-x-[-1] scale-y-[-1]';

  return (
    <svg viewBox="0 0 36 36" fill="none" className={`${className} ${rotation}`} aria-hidden="true">
      <path d="M29 29C19 28 12 21 11 9" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M6.5 14L11 8L16.5 13.5"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
