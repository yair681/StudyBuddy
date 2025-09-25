
import React from 'react';

const iconProps = {
  className: "w-6 h-6",
  strokeWidth: 1.5,
  stroke: "currentColor",
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const SummarizeIcon: React.FC = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M4 6h16M4 12h10M4 18h14" />
  </svg>
);

export const QAIcon: React.FC = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    <path d="M10 11h.01M14 11h.01M7 11h.01"></path>
  </svg>
);

export const ExplainIcon: React.FC = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M12 16v.01"></path>
    <path d="M12 13a2 2 0 0 0 .914-3.782 1.98 1.98 0 0 0-2.414.483"></path>
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 12h.01"></path>
  </svg>
);

export const QuizIcon: React.FC = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M9 12l2 2l4-4"></path>
    <path d="M12 21a9 9 0 1 0-9-9"></path>
    <path d="M12 3v1"></path>
    <path d="M21 12h-1"></path>
    <path d="M3 12h1"></path>
    <path d="M12 21v-1"></path>
  </svg>
);

export const FlashcardIcon: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24" >
        <rect x="3" y="5" width="18" height="14" rx="2" ry="2"></rect>
        <line x1="7" y1="12" x2="11" y2="12"></line>
    </svg>
);

export const EssayIcon: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24">
        <path d="M14 3v4a1 1 0 0 0 1 1h4"></path>
        <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"></path>
        <line x1="9" y1="9" x2="10" y2="9"></line>
        <line x1="9" y1="13" x2="15" y2="13"></line>
        <line x1="9" y1="17" x2="15" y2="17"></line>
    </svg>
);

export const ChatIcon: React.FC = () => (
    <svg {...iconProps} viewBox="0 0 24 24">
        <path d="M4 21v-13a3 3 0 0 1 3 -3h10a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-9l-4 4"></path>
        <line x1="12" y1="11" x2="12" y2="11.01"></line>
        <line x1="8" y1="11" x2="8" y2="11.01"></line>
        <line x1="16" y1="11" x2="16" y2="11.01"></line>
    </svg>
);
