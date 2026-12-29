import type { SVGProps } from "react";

// Crisp inline WhatsApp brand mark inheriting currentColor so buttons, floating docks,
// and contact cards render the recognizable logo at any size in both Day and Night modes.
export function WhatsAppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12.04 2C6.55 2 2.09 6.46 2.09 11.95c0 1.75.46 3.46 1.33 4.97L2 22l5.22-1.37a9.9 9.9 0 0 0 4.82 1.24h.01c5.48 0 9.94-4.46 9.94-9.95C21.99 6.46 17.53 2 12.04 2Zm0 18.18h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.26.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

// Compact Google Maps pin mark used exclusively on external Google Maps directions buttons.
export function GoogleMapsPinLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.45 6.45 11.42 7.01 11.93.28.25.7.25.98 0 .56-.51 7.01-6.48 7.01-11.93C19.5 5.36 16.14 2 12 2Z"
        fill="currentColor"
      />
      <circle cx="12" cy="9.5" r="3.1" fill="var(--logo-plate-bg)" />
    </svg>
  );
}
