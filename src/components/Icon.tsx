'use strict';

import React from 'react';

type IconName =
  | 'arrow_back'
  | 'arrow_downward'
  | 'arrow_forward'
  | 'call'
  | 'check_circle'
  | 'close'
  | 'cloud'
  | 'download'
  | 'error'
  | 'integration_instructions'
  | 'location_on'
  | 'mail'
  | 'map'
  | 'menu'
  | 'open_in_new'
  | 'school'
  | 'send'
  | 'smart_toy'
  | 'verified';

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
};

const paths: Record<IconName, React.ReactNode> = {
  arrow_back: <path d="M19 12H5m0 0 6-6m-6 6 6 6" />,
  arrow_downward: <path d="M12 5v14m0 0 6-6m-6 6-6-6" />,
  arrow_forward: <path d="M5 12h14m0 0-6-6m6 6-6 6" />,
  call: <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.1 5.18 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72c.12.92.33 1.81.63 2.65a2 2 0 0 1-.45 2.11L9 10.76a16 16 0 0 0 4.24 4.24l1.27-1.27a2 2 0 0 1 2.11-.45c.84.3 1.73.51 2.65.63A2 2 0 0 1 22 16.92Z" />,
  check_circle: <><path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /><path d="m9 12 2 2 4-4" /></>,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  cloud: <path d="M17.5 19H8a5 5 0 0 1-.88-9.92A7 7 0 0 1 20 12.1 3.5 3.5 0 0 1 17.5 19Z" />,
  download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></>,
  error: <><path d="M12 9v4" /><path d="M12 17h.01" /><path d="M10.3 4.2 2.7 18a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" /></>,
  integration_instructions: <><path d="m8 9-3 3 3 3" /><path d="m16 9 3 3-3 3" /><path d="m14 5-4 14" /><path d="M4 4h16v16H4z" /></>,
  location_on: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><path d="M12 10a2 2 0 1 0 0 .01" /></>,
  mail: <><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /><path d="m22 7-10 6L2 7" /></>,
  map: <><path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z" /><path d="M9 3v15M15 6v15" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  open_in_new: <><path d="M14 4h6v6" /><path d="m10 14 10-10" /><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" /></>,
  school: <><path d="m22 10-10-5-10 5 10 5 10-5Z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></>,
  smart_toy: <><path d="M12 8V4" /><path d="M8 4h8" /><path d="M6 8h12a3 3 0 0 1 3 3v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-5a3 3 0 0 1 3-3Z" /><path d="M9 14h.01M15 14h.01" /><path d="M9 18h6" /></>,
  verified: <><path d="m12 2 2.4 2.8 3.7-.4.8 3.6 3.1 2-1.6 3.3.8 3.6-3.6.8-2 3.1-3.3-1.6-3.3 1.6-2-3.1-3.6-.8.8-3.6L2 10l3.1-2 .8-3.6 3.7.4L12 2Z" /><path d="m9 12 2 2 4-4" /></>,
};

export default function Icon({ name, size = 20, className, style }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      focusable="false"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      style={style}
      viewBox="0 0 24 24"
      width={size}
    >
      {paths[name]}
    </svg>
  );
}
