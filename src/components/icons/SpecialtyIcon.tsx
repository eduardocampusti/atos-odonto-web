import type { SpecialtyId } from "@/data/specialties";

interface SpecialtyIconProps {
  id: SpecialtyId;
  className?: string;
}

/**
 * Custom hairline architectural dental icons tailored to the approved Atos Odonto aesthetic.
 */
export function SpecialtyIcon({
  id,
  className = "h-10 w-10",
}: SpecialtyIconProps) {
  switch (id) {
    case "implantodontia":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Crown */}
          <path
            d="M16 11.5C16 8.5 18.8 6.5 21.5 7.4C23.1 7.9 24.9 7.9 26.5 7.4C29.2 6.5 32 8.5 32 11.5C32 15.2 29.8 18.5 28.5 20H19.5C18.2 18.5 16 15.2 16 11.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Abutment collar */}
          <path
            d="M19.5 20H28.5V23.5H19.5V20Z"
            stroke="#007FE0"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Titanium implant fixture */}
          <path
            d="M20.5 23.5H27.5L26.3 39.2C26.2 40.5 25.2 41.5 24 41.5C22.8 41.5 21.8 40.5 21.7 39.2L20.5 23.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M20.9 28H27.1M21.2 32H26.8M21.5 36H26.5"
            stroke="#007FE0"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ortodontia":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Archwire */}
          <path
            d="M6 24H42"
            stroke="#007FE0"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Left tooth + bracket */}
          <rect
            x="9.5"
            y="14"
            width="11"
            height="20"
            rx="4.5"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <rect
            x="12.5"
            y="21"
            width="5"
            height="6"
            rx="1.2"
            fill="white"
            stroke="#007FE0"
            strokeWidth="1.7"
          />
          {/* Right tooth + bracket */}
          <rect
            x="27.5"
            y="14"
            width="11"
            height="20"
            rx="4.5"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <rect
            x="30.5"
            y="21"
            width="5"
            height="6"
            rx="1.2"
            fill="white"
            stroke="#007FE0"
            strokeWidth="1.7"
          />
          {/* Alignment indicator dots */}
          <circle cx="24" cy="24" r="2.2" fill="#007FE0" />
        </svg>
      );

    case "estetica-dental":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M15.5 11.5C11.8 11.5 9.5 14.8 10 19.2C10.5 23.6 12.2 26.8 13.4 33.8C14.1 37.8 15.8 40 17.8 40C19.6 40 20.6 37.2 21.8 33.4C22.4 31.4 25.6 31.4 26.2 33.4C27.4 37.2 28.4 40 30.2 40C32.2 40 33.9 37.8 34.6 33.8C35.8 26.8 37.5 23.6 38 19.2C38.5 14.8 36.2 11.5 32.5 11.5C29.7 11.5 27.6 13.2 24 13.2C20.4 13.2 18.3 11.5 15.5 11.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle luster sparkle */}
          <path
            d="M36 6.5V12.5M33 9.5H39"
            stroke="#007FE0"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M16 17.5C16.2 19.6 17.1 21.3 18.5 22.5"
            stroke="#007FE0"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "endodontia":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M15.5 10.5C11.8 10.5 9.5 13.8 10 18.4C10.5 23 12.4 26.5 13.6 33.8C14.3 38 16 40.5 18 40.5C19.8 40.5 20.8 37.6 22 33.8C22.5 32 25.5 32 26 33.8C27.2 37.6 28.2 40.5 30 40.5C32 40.5 33.7 38 34.4 33.8C35.6 26.5 37.5 23 38 18.4C38.5 13.8 36.2 10.5 32.5 10.5C29.7 10.5 27.6 12.2 24 12.2C20.4 12.2 18.3 10.5 15.5 10.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Precision root canals */}
          <path
            d="M24 19V25.5M24 25.5C21.5 26.2 19.6 29.4 18.5 35.8M24 25.5C26.5 26.2 28.4 29.4 29.5 35.8"
            stroke="#007FE0"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="18.5" r="2.2" fill="#007FE0" />
        </svg>
      );

    case "proteses-dentarias":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Three-unit prosthetic bridge */}
          <path
            d="M8.5 20C8.5 15.8 11.4 13.5 14.5 13.5C17.6 13.5 19.8 15.6 20 18.8C20.2 15.6 21.8 13.5 24 13.5C26.2 13.5 27.8 15.6 28 18.8C28.2 15.6 30.4 13.5 33.5 13.5C36.6 13.5 39.5 15.8 39.5 20V25.5C39.5 28.5 37.2 31 34 31H14C10.8 31 8.5 28.5 8.5 25.5V20Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 18.5V30.5M28.5 18.5V30.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Gingival / prosthetic base curve */}
          <path
            d="M11 35.5C15 38.2 20 39.2 24 39.2C28 39.2 33 38.2 37 35.5"
            stroke="#007FE0"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case "odontopediatria":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M15.8 11C12.2 11 10 14.2 10.5 18.5C11 22.8 12.6 26.2 13.8 32.8C14.5 36.8 16.2 39 18.2 39C20 39 20.9 36.4 22 32.8C22.6 30.9 25.4 30.9 26 32.8C27.1 36.4 28 39 29.8 39C31.8 39 33.5 36.8 34.2 32.8C35.4 26.2 37 22.8 37.5 18.5C38 14.2 35.8 11 32.2 11C29.5 11 27.4 12.6 24 12.6C20.6 12.6 18.5 11 15.8 11Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Friendly gentle smile motif */}
          <circle cx="19.5" cy="20.5" r="1.4" fill="#007FE0" />
          <circle cx="28.5" cy="20.5" r="1.4" fill="#007FE0" />
          <path
            d="M19.8 25C21.1 26.7 22.5 27.5 24 27.5C25.5 27.5 26.9 26.7 28.2 25"
            stroke="#007FE0"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
