export interface NavItem {
  label: string;
  href: "/" | "/about" | "/services" | "/contact";
}

export interface SitePhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  timestamp: string;
  cameraLabel: string;
}

export interface ServiceItem {
  slug:
    | "indoor-dome"
    | "outdoor-bullet"
    | "ip-hd-systems"
    | "dvr-nvr-setup"
    | "phone-viewing"
    | "repair-maintenance"
    | "system-upgrades"
    | "biometric-installation";
  title: string;
  shortTitle: string;
  summary: string;
  suits: string;
  included: readonly string[];
  photoId: SitePhoto["id"];
  channelCode: string;
}

export interface InstallStep {
  code: string;
  title: string;
  description: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PlannerCamera {
  id: string;
  label: string;
  x: number;
  y: number;
  angleDeg: number;
  fovDeg: number;
  range: number;
  defaultOn: boolean;
}

export interface PlannerWall {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface PlannerRoomLabel {
  text: string;
  x: number;
  y: number;
}

export interface PlannerPreset {
  id: "home" | "shop" | "office";
  label: string;
  description: string;
  viewBox: { width: number; height: number };
  outline: string;
  walls: readonly PlannerWall[];
  labels: readonly PlannerRoomLabel[];
  cameras: readonly PlannerCamera[];
}

export const WHATSAPP_DRAFT_MESSAGE =
  "Hello Sahoo Technology, I want to know about your CCTV installation and other details. Please share details about your services.";

export const BUSINESS = {
  name: "Sahoo Technology",
  category: "CCTV surveillance",
  ownerName: "Omm Prakash Sahoo",
  phoneDisplay: "+91 98611 89394",
  phoneHref: "tel:+919861189394",
  whatsappHref: `https://wa.me/919861189394?text=${encodeURIComponent(WHATSAPP_DRAFT_MESSAGE)}`,
  email: "omprakashsahoo5122007@gmail.com",
  emailHref: "mailto:omprakashsahoo5122007@gmail.com",
  town: "Kesora, Bhubaneswar",
  city: "Bhubaneswar",
  locality: "Kesora",
  state: "Odisha",
  postalCode: "751002",
  country: "IN",
  streetAddress: "Jagannath Nibasa, Sainik Nagar, near SBI Colony, Kesora",
  fullAddress:
    "Jagannath Nibasa, Sainik Nagar, near SBI Colony, Kesora, Bhubaneswar, Odisha 751002",
  plusCode: "7VCG+M5 Kesora, Odisha",
  coordinates: {
    lat: 20.2717085,
    lng: 85.8754385,
  },
  hoursLabel: "Open 24 hours",
  hoursDays: "Monday – Sunday",
  mapsShareUrl: "https://share.google/xM113rEnxbM7FEgER",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=20.2717085,85.8754385&z=16&output=embed",
  summary:
    "CCTV surveillance installation, recorder setup, phone live viewing, and maintenance based in Kesora, Bhubaneswar.",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export const BRAND_ASSETS = {
  logoLockup: "/images/sahoo-logo-lockup.png",
  logoMark: "/images/sahoo-logo-mark.png",
  banner: "/images/sahoo-technology-banner.jpg",
} as const;

// Strictly factual descriptions of visible content in each supplied photograph;
// no image is labelled as a completed project or given unverified claims.
export const PHOTOS: Record<string, SitePhoto> = {
  poeRack: {
    id: "poeRack",
    src: "/images/poe-network-nvr-rack.jpg",
    width: 1500,
    height: 2000,
    alt: "Open wall-mounted CCTV network rack containing two patch panels, two PoE+ switches with lit green status LEDs, grey patch cables, and a black recorder unit.",
    caption:
      "Wall-mounted network rack with two 24-port patch panels, two 16-port PoE+ switches, and a rack recorder unit.",
    timestamp: "CH-01 · RACK",
    cameraLabel: "CAM 01",
  },
  dvrCabinet: {
    id: "dvrCabinet",
    src: "/images/hikvision-dvr-cabinet.jpg",
    width: 1200,
    height: 1600,
    alt: "Wall cabinet housing a multi-channel coaxial DVR with BNC connectors, power adapters, trunked cables, and Hikvision Turbo HD DVR and Netgear boxes.",
    caption:
      "Wall cabinet with a coaxial DVR connected via BNC leads, power strip, adapters, and conduit wiring.",
    timestamp: "CH-02 · DVR",
    cameraLabel: "CAM 02",
  },
  samsungHome: {
    id: "samsungHome",
    src: "/images/samsung-4ch-home-monitor.jpg",
    width: 1600,
    height: 1200,
    alt: "Wall-mounted Samsung monitor displaying a four-camera view covering a driveway gate, porch, side corridor, and rear courtyard.",
    caption:
      "Four-channel monitor view covering a gate, covered porch, side passage, and rear courtyard.",
    timestamp: "CH-03 · 4CH",
    cameraLabel: "CAM 03",
  },
  hpOffice: {
    id: "hpOffice",
    src: "/images/hp-16ch-office-monitor.jpg",
    width: 1401,
    height: 869,
    alt: "Wall-mounted HP monitor showing a 16-channel surveillance grid with office desks, staircases, monochrome infrared rooms, and one no-video slot.",
    caption:
      "Sixteen-channel monitor displaying office desks, stairwells, monochrome night-mode views, and one unused slot.",
    timestamp: "CH-04 · 16CH",
    cameraLabel: "CAM 04",
  },
  lgRetail: {
    id: "lgRetail",
    src: "/images/lg-27ch-retail-monitor.jpg",
    width: 960,
    height: 1280,
    alt: "Wall-mounted LG monitor showing 27 active camera feeds of indoor shelving aisles, desk areas, and an outdoor parking area.",
    caption:
      "Twenty-seven live camera feeds across indoor shelving aisles, desk spaces, and an outdoor parking area.",
    timestamp: "CH-05 · 27CH",
    cameraLabel: "CAM 05",
  },
  vigiVenue: {
    id: "vigiVenue",
    src: "/images/tplink-vigi-commercial-monitor.jpg",
    width: 1125,
    height: 2000,
    alt: "Monitor displaying a multi-camera layout with indoor counter areas, hallways, outdoor seating, and one uninitialized channel slot.",
    caption:
      "Multi-camera monitor showing indoor counters, corridors, outdoor seating, and an uninitialized slot.",
    timestamp: "CH-06 · MULTI",
    cameraLabel: "CAM 06",
  },
  frontechFault: {
    id: "frontechFault",
    src: "/images/frontech-4ch-monitor.jpg",
    width: 1600,
    height: 1200,
    alt: "Wall-mounted Frontech monitor displaying three live feeds and one fourth channel showing a Video Loss notice.",
    caption:
      "Four-channel monitor showing three active feeds alongside one channel displaying a Video Loss alert.",
    timestamp: "CH-07 · DIAG",
    cameraLabel: "CAM 07",
  },
  biometricBanner: {
    id: "biometricBanner",
    src: "/images/sahoo-biometric-banner-detail.png",
    width: 640,
    height: 480,
    alt: "Biometric section from the Sahoo Technology banner displaying a face recognition, fingerprint, card, and attendance terminal.",
    caption:
      "Biometric attendance section from the Sahoo Technology banner covering face recognition, fingerprint, and card terminals.",
    timestamp: "CH-08 · BIO",
    cameraLabel: "CAM 08",
  },
} as const;

export const GALLERY_PHOTOS: readonly SitePhoto[] = [
  PHOTOS.samsungHome,
  PHOTOS.hpOffice,
  PHOTOS.poeRack,
  PHOTOS.lgRetail,
  PHOTOS.dvrCabinet,
  PHOTOS.vigiVenue,
  PHOTOS.frontechFault,
] as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    slug: "indoor-dome",
    title: "Indoor dome cameras",
    shortTitle: "Indoor dome",
    summary:
      "Low-profile ceiling cameras suited for living rooms, hallways, reception desks, billing counters, and office floors.",
    suits: "Homes, shops, offices, and interior corridors",
    included: [
      "Ceiling placement check to minimize glare from windows and tube lights",
      "Mounting, concealed or trunked cabling, and angle adjustment",
      "Recorder channel configuration and live feed labelling",
    ],
    photoId: "hpOffice",
    channelCode: "SVC-01",
  },
  {
    slug: "outdoor-bullet",
    title: "Outdoor bullet cameras",
    shortTitle: "Outdoor bullet",
    summary:
      "Directional exterior cameras aimed at gates, driveways, parking zones, side walls, and shop shutters.",
    suits: "Boundary walls, entry gates, yards, and storefronts",
    included: [
      "Positioning to cover approach paths without unnecessary sky exposure",
      "Weather-protected junction boxes and cable routing into the recorder",
      "Night infrared reflection check against nearby walls and poles",
    ],
    photoId: "samsungHome",
    channelCode: "SVC-02",
  },
  {
    slug: "ip-hd-systems",
    title: "IP and HD camera systems",
    shortTitle: "IP & HD systems",
    summary:
      "Structured network camera setups using PoE switches and patch panels alongside coaxial HD camera installations.",
    suits: "Multi-room homes, retail aisles, offices, and larger floors",
    included: [
      "System layout matching cable distance and camera count to the site",
      "Labelled patch panels, PoE switch wiring, or coaxial BNC termination",
      "Monitor split-screen setup for clear day-to-day viewing",
    ],
    photoId: "poeRack",
    channelCode: "SVC-03",
  },
  {
    slug: "dvr-nvr-setup",
    title: "DVR and NVR recording setup",
    shortTitle: "DVR / NVR setup",
    summary:
      "Dedicated recorder cabinet installation, hard-drive formatting, recording schedules, and date-time sync.",
    suits: "New installations and sites needing reliable local playback",
    included: [
      "Safe placement inside a ventilated cabinet or rack with power management",
      "Continuous or motion-based recording schedule configuration",
      "Verification of playback search and accurate system clock",
    ],
    photoId: "dvrCabinet",
    channelCode: "SVC-04",
  },
  {
    slug: "phone-viewing",
    title: "Phone live viewing",
    shortTitle: "Phone viewing",
    summary:
      "Connecting your existing or newly installed recorder to your mobile phone app for live check-ins and playback.",
    suits: "Homeowners and business owners checking their premises away from site",
    included: [
      "Router network link and recorder mobile app pairing",
      "Strong password setup for owner and family/staff access",
      "Walkthrough showing live view, playback, and clip saving",
    ],
    photoId: "lgRetail",
    channelCode: "SVC-05",
  },
  {
    slug: "repair-maintenance",
    title: "Repair and maintenance",
    shortTitle: "Repair & upkeep",
    summary:
      "Fault finding for blank or Video Loss channels, loose BNC/RJ45 connectors, adapter issues, and blurry lenses.",
    suits: "Existing systems showing dropped feeds, fogged views, or recorder alerts",
    included: [
      "Channel-by-channel signal, power adapter, and cable continuity check",
      "Connector re-termination, lens cleaning, and angle re-alignment",
      "Hard-drive health and recording continuity verification",
    ],
    photoId: "frontechFault",
    channelCode: "SVC-06",
  },
  {
    slug: "system-upgrades",
    title: "Upgrades to existing systems",
    shortTitle: "System upgrades",
    summary:
      "Expanding channel capacity, adding cameras to blind spots, or moving older setups to clearer network recorders.",
    suits: "Properties adding new floors, extra entry points, or higher camera counts",
    included: [
      "Assessment of reusable cables, mounts, power supplies, and racks",
      "Recorder capacity planning for additional channels and storage",
      "Re-balancing the monitor grid so new and existing cameras display clearly",
    ],
    photoId: "vigiVenue",
    channelCode: "SVC-07",
  },
  {
    slug: "biometric-installation",
    title: "Biometric installation",
    shortTitle: "Biometric",
    summary:
      "Wall-mounted face recognition, fingerprint, card, and biometric attendance machines wired for everyday staff entry and attendance tracking.",
    suits: "Offices, shops, schools, clinics, and staffed workplaces",
    included: [
      "Entry-point placement check for lighting, mounting height, and power socket access",
      "Device mounting, neat power and network cable routing, and network link setup",
      "Basic walkthrough for enrolling users and viewing attendance logs on the terminal",
    ],
    photoId: "biometricBanner",
    channelCode: "SVC-08",
  },
] as const;

export const INSTALL_STEPS: readonly InstallStep[] = [
  {
    code: "01",
    title: "Site visit",
    description:
      "Walk the entry points, corridors, parking area, and recorder spot in person.",
    detail:
      "Checks lighting direction, cable paths, power sockets, and where a monitor or rack fits cleanly.",
  },
  {
    code: "02",
    title: "Camera plan",
    description:
      "Map where indoor dome and outdoor bullet cameras sit so blind spots stay small.",
    detail:
      "Matches camera counts, lens angles, and recorder channels to the layout of your building.",
  },
  {
    code: "03",
    title: "Installation",
    description:
      "Mount cameras, dress cables neatly through conduit or trunking, and secure the recorder.",
    detail:
      "Terminates coaxial BNC or Cat6 PoE leads cleanly and protects outdoor joints from rain.",
  },
  {
    code: "04",
    title: "Phone viewing setup",
    description:
      "Link the recorder to your phone and local monitor, with timestamps set accurately.",
    detail:
      "Demonstrates live view, motion alerts, date-based playback, and saving clips.",
  },
  {
    code: "05",
    title: "Support",
    description:
      "Reach Sahoo Technology directly for troubleshooting, connector repairs, or extra cameras.",
    detail:
      "Call +91 98611 89394 when a channel drops, a lens needs cleaning, or you expand your site.",
  },
] as const;

export const HOW_WE_WORK: readonly {
  index: string;
  title: string;
  body: string;
}[] = [
  {
    index: "01",
    title: "Clear advice",
    body: "We explain where cameras help most, how HD and IP systems differ, and what your recorder cabinet needs before any drilling starts.",
  },
  {
    index: "02",
    title: "Tidy installation",
    body: "Cables are routed through trunking or conduit, connections are seated inside junction boxes or racks, and camera angles are aligned on a live monitor.",
  },
  {
    index: "03",
    title: "Support after installation",
    body: "If a feed shows Video Loss, a power adapter fails, or you switch phones later, you speak directly with Sahoo Technology.",
  },
] as const;

export const FAQS: readonly FaqItem[] = [
  {
    id: "phone-viewing",
    question: "Can I view my CCTV cameras on my phone when I am away?",
    answer:
      "Yes, provided the DVR or NVR recorder is connected to a working internet router at the site. Once paired with the recorder's mobile app and secured with your own password, you can check live feeds and recorded playback over mobile data or Wi-Fi.",
  },
  {
    id: "night-recording",
    question: "How do cameras record at night or in low light?",
    answer:
      "Most indoor dome and outdoor bullet cameras use built-in infrared (IR) LEDs to switch into crisp black-and-white night mode automatically when darkness falls. Some camera models also include white-light LEDs for low-light colour viewing. Proper placement away from nearby walls prevents glare from bouncing back into the lens.",
  },
  {
    id: "footage-storage",
    question: "How long is recorded footage stored on a DVR or NVR?",
    answer:
      "Retention depends on four factors: the hard-drive size, how many cameras are connected, each camera's resolution and compression format, and whether recording is continuous or motion-triggered. When the drive fills up, standard recorders overwrite the oldest footage automatically in a loop.",
  },
  {
    id: "power-cuts",
    question: "What happens during a power cut?",
    answer:
      "Cameras and recorders stop recording without backup power. To keep recording through short outages, the recorder, camera power supply (or PoE switch), and internet router are typically connected to a UPS or inverter circuit. Once power returns, the recorder resumes recording automatically.",
  },
] as const;

// Schematic presets for the interactive SVG coverage illustration on /services.
// Coordinates sit inside a 640x360 viewport; labelled explicitly as an illustration.
export const PLANNER_PRESETS: readonly PlannerPreset[] = [
  {
    id: "home",
    label: "Home",
    description: "Illustrative residential layout with gate, porch, living room, and side passage.",
    viewBox: { width: 640, height: 360 },
    outline: "M 40 36 H 600 V 324 H 40 Z",
    walls: [
      { x1: 40, y1: 185, x2: 260, y2: 185 },
      { x1: 315, y1: 185, x2: 600, y2: 185 },
      { x1: 280, y1: 36, x2: 280, y2: 132 },
      { x1: 460, y1: 185, x2: 460, y2: 270 },
    ],
    labels: [
      { text: "GATE / DRIVEWAY", x: 135, y: 112 },
      { text: "SIDE PASSAGE", x: 440, y: 112 },
      { text: "LIVING / HALL", x: 245, y: 258 },
      { text: "REAR YARD", x: 528, y: 258 },
    ],
    cameras: [
      { id: "h1", label: "Gate", x: 52, y: 48, angleDeg: 35, fovDeg: 78, range: 235, defaultOn: true },
      { id: "h2", label: "Porch", x: 286, y: 174, angleDeg: 135, fovDeg: 84, range: 205, defaultOn: true },
      { id: "h3", label: "Hall", x: 52, y: 312, angleDeg: -38, fovDeg: 82, range: 220, defaultOn: true },
      { id: "h4", label: "Rear yard", x: 588, y: 48, angleDeg: 132, fovDeg: 78, range: 230, defaultOn: false },
    ],
  },
  {
    id: "shop",
    label: "Shop",
    description: "Illustrative retail floor with shutter entry, billing counter, aisles, and storeroom.",
    viewBox: { width: 640, height: 360 },
    outline: "M 48 38 H 592 V 322 H 48 Z",
    walls: [
      { x1: 48, y1: 224, x2: 390, y2: 224 },
      { x1: 455, y1: 224, x2: 592, y2: 224 },
      { x1: 210, y1: 78, x2: 210, y2: 178 },
      { x1: 356, y1: 78, x2: 356, y2: 178 },
    ],
    labels: [
      { text: "AISLE A", x: 128, y: 132 },
      { text: "AISLE B", x: 283, y: 132 },
      { text: "AISLE C", x: 472, y: 132 },
      { text: "BILLING COUNTER", x: 215, y: 278 },
      { text: "STOCK ROOM", x: 515, y: 278 },
    ],
    cameras: [
      { id: "s1", label: "Shutter", x: 60, y: 50, angleDeg: 36, fovDeg: 80, range: 240, defaultOn: true },
      { id: "s2", label: "Counter", x: 60, y: 310, angleDeg: -26, fovDeg: 82, range: 235, defaultOn: true },
      { id: "s3", label: "Aisles", x: 580, y: 50, angleDeg: 144, fovDeg: 80, range: 255, defaultOn: true },
      { id: "s4", label: "Stock", x: 580, y: 310, angleDeg: -146, fovDeg: 78, range: 210, defaultOn: false },
    ],
  },
  {
    id: "office",
    label: "Office",
    description: "Illustrative workspace with reception, workstation floor, meeting room, and stairwell.",
    viewBox: { width: 640, height: 360 },
    outline: "M 42 36 H 598 V 324 H 42 Z",
    walls: [
      { x1: 205, y1: 36, x2: 205, y2: 175 },
      { x1: 420, y1: 36, x2: 420, y2: 165 },
      { x1: 420, y1: 215, x2: 598, y2: 215 },
      { x1: 42, y1: 222, x2: 205, y2: 222 },
    ],
    labels: [
      { text: "RECEPTION", x: 122, y: 126 },
      { text: "DESKS", x: 312, y: 152 },
      { text: "MEETING ROOM", x: 508, y: 118 },
      { text: "STAIRWELL", x: 122, y: 274 },
      { text: "SERVER / RACK", x: 508, y: 274 },
    ],
    cameras: [
      { id: "o1", label: "Reception", x: 54, y: 48, angleDeg: 40, fovDeg: 82, range: 210, defaultOn: true },
      { id: "o2", label: "Work floor", x: 218, y: 48, angleDeg: 58, fovDeg: 88, range: 265, defaultOn: true },
      { id: "o3", label: "Meeting", x: 586, y: 48, angleDeg: 140, fovDeg: 78, range: 210, defaultOn: false },
      { id: "o4", label: "Stairwell", x: 54, y: 312, angleDeg: -35, fovDeg: 78, range: 200, defaultOn: true },
      { id: "o5", label: "Rack area", x: 586, y: 312, angleDeg: -145, fovDeg: 76, range: 210, defaultOn: false },
    ],
  },
] as const;

export function getServiceBySlug(slug: string | null | undefined): ServiceItem | undefined {
  if (!slug) return undefined;
  return SERVICES.find((service) => service.slug === slug);
}

export function getPhotoById(id: SitePhoto["id"]): SitePhoto {
  return PHOTOS[id];
}
