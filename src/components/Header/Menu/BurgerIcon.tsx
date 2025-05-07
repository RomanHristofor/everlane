import React from "react";

interface Props {
  isOpen: boolean;
  onClick?: () => void;
}

export default function BurgerIcon({isOpen, onClick}: Props) {
  return (
    <div
      className={`block md:hidden ${isOpen && 'absolute right-2 top-2 z-50'}`}
    >
      <button
        onClick={onClick}
        className="flex items-center justify-center p-2"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          // Cross icon
          <svg
            className="w-6 h-6 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          // Burger icon
          <svg
            className="w-6 h-6 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
