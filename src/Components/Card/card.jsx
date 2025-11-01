import React from "react";

/**
 * Reusable Card component
 * Props:
 * - title (string): Optional title at the top
 * - children (ReactNode): Any JSX inside the card
 * - className (string): Extra Tailwind classes for custom styling
 * - footer (ReactNode): Optional footer content
 */
const Card = ({ title, children, footer, className = "" }) => {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 ${className}`}
    >
      {/* Header */}
      {title && (
        <div className="px-5 py-3 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        </div>
      )}

      {/* Main Content */}
      <div className="p-5">{children}</div>

      {/* Footer */}
      {footer && <div className="px-5 py-3 border-t border-gray-100">{footer}</div>}
    </div>
  );
};

export default Card;
