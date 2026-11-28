import React from 'react';

export const WaveLogo: React.FC<{ className?: string; showLabel?: boolean }> = ({
  className = 'h-7',
  showLabel = true,
}) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full bg-[#1DC4FF]/12 border border-[#1DC4FF]/35 px-2.5 py-1 ${className}`}
  >
    <svg viewBox="0 0 28 28" className="w-4 h-4 shrink-0" fill="none">
      <circle cx="14" cy="14" r="13" fill="#1DC4FF" />
      {/* Minimalist clean Wave emblem */}
      <ellipse cx="14" cy="15.5" rx="6.2" ry="7.2" fill="#0B1B2B" />
      <ellipse cx="14" cy="16.5" rx="4.1" ry="5.2" fill="#FFFFFF" />
      <circle cx="12.2" cy="11.8" r="1.15" fill="#FFFFFF" />
      <circle cx="15.8" cy="11.8" r="1.15" fill="#FFFFFF" />
      <circle cx="12.4" cy="11.8" r="0.55" fill="#0B1B2B" />
      <circle cx="15.6" cy="11.8" r="0.55" fill="#0B1B2B" />
      <path d="M12.6 13.6L14 15.1L15.4 13.6H12.6Z" fill="#FFB800" />
    </svg>
    {showLabel && (
      <span className="text-[11px] font-semibold tracking-wider text-[#E8F9FF] uppercase">
        Wave
      </span>
    )}
  </span>
);

export const OrangeMoneyLogo: React.FC<{ className?: string; showLabel?: boolean }> = ({
  className = 'h-7',
  showLabel = true,
}) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full bg-[#FF6600]/12 border border-[#FF6600]/38 px-2.5 py-1 ${className}`}
  >
    <svg viewBox="0 0 28 28" className="w-4 h-4 shrink-0" fill="none">
      <rect width="28" height="28" rx="6" fill="#FF6600" />
      <path
        d="M8.5 11.5H18.5M18.5 11.5L15.2 8.2M18.5 11.5L15.2 14.8"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 17H9.5M9.5 17L12.8 13.7M9.5 17L12.8 20.3"
        stroke="#111111"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    {showLabel && (
      <span className="text-[11px] font-semibold tracking-wider text-[#FFF1E6] uppercase">
        Orange Money
      </span>
    )}
  </span>
);

export const CardBadge: React.FC<{ className?: string }> = ({ className = 'h-7' }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE6]/8 border border-[#C8A26A]/25 px-2.5 py-1 ${className}`}
  >
    <svg viewBox="0 0 32 20" className="w-5 h-3.5 shrink-0" fill="none">
      <circle cx="12" cy="10" r="7" fill="#EB001B" fillOpacity="0.85" />
      <circle cx="20" cy="10" r="7" fill="#F79E1B" fillOpacity="0.85" />
    </svg>
    <span className="text-[10.5px] font-medium tracking-wider text-[#F4EFE6]/90 uppercase">
      Visa · MC
    </span>
  </span>
);

export const PaymentTrustRow: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className={`flex flex-wrap items-center ${compact ? 'gap-1.5' : 'gap-2.5'}`}>
    <WaveLogo className={compact ? 'h-6' : 'h-7'} />
    <OrangeMoneyLogo className={compact ? 'h-6' : 'h-7'} />
    <CardBadge className={compact ? 'h-6' : 'h-7'} />
  </div>
);
