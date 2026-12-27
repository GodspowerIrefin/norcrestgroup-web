// NAICS codes shown on the home and Capabilities pages.
//
// This file is separate from lib/site.ts on purpose: site.ts is imported by
// the header, so its contents can end up in browser code. Import this file
// from server components only, so unpublished codes stay private.

// Change to true ONLY after the SAM.gov registration lists the IT codes below.
const IT_CODES_IN_SAM = false;

type Naics = { code: string; label: string };

// 518210 (Computing Infrastructure Providers, Data Processing, Web Hosting) is
// optional; add it here if it is also added to SAM.gov.
const itCodes: Naics[] = [
  { code: "541512", label: "Computer Systems Design Services" },
  { code: "541511", label: "Custom Computer Programming Services" },
  { code: "541513", label: "Computer Facilities Management Services" },
  { code: "541519", label: "Other Computer Related Services" },
];

const secondaryCodes: Naics[] = [
  { code: "541611", label: "Administrative Management & General Management Consulting Services" },
  { code: "561210", label: "Facilities Support Services" },
];

export const naics: Naics[] = IT_CODES_IN_SAM
  ? [...itCodes, ...secondaryCodes]
  : secondaryCodes;
