import { TimeZoneEntry } from './types';

// The target New Year event: Jan 1, 2026, 00:00:00 (Midnight)
export const TARGET_YEAR = 2026;
export const TARGET_MONTH = 0; // January
export const TARGET_DAY = 1;

export const TIME_ZONES: TimeZoneEntry[] = [
  { offset: 14, offsetString: "UTC+14:00", names: ["LINT"], places: "Kiritimati (Kiribati), Line Islands" },
  { offset: 13.75, offsetString: "UTC+13:45", names: ["CHADT"], places: "Chatham Islands (New Zealand)" },
  { offset: 13, offsetString: "UTC+13:00", names: ["WST", "TOT"], places: "Nuku'alofa (Tonga), Apia (Samoa)" },
  { offset: 12.75, offsetString: "UTC+12:45", names: ["CHAST"], places: "Chatham Islands (Standard Time)" },
  { offset: 12, offsetString: "UTC+12:00", names: ["NZST", "FJT"], places: "Auckland, Suva, Kamchatka" },
  { offset: 11, offsetString: "UTC+11:00", names: ["SBT", "MAGT"], places: "Noumea, Honiara, Magadan" },
  { offset: 10.5, offsetString: "UTC+10:30", names: ["ACDT", "LHST"], places: "Adelaide (DST), Lord Howe Island" },
  { offset: 10, offsetString: "UTC+10:00", names: ["AEST", "ChT"], places: "Sydney, Brisbane, Vladivostok, Guam" },
  { offset: 9.5, offsetString: "UTC+09:30", names: ["ACST"], places: "Darwin, Alice Springs" },
  { offset: 9, offsetString: "UTC+09:00", names: ["JST", "KST"], places: "Tokyo, Seoul, Pyongyang" },
  { offset: 8.75, offsetString: "UTC+08:45", names: ["ACWST"], places: "Eucla (Australia)" },
  { offset: 8, offsetString: "UTC+08:00", names: ["CST", "AWST"], places: "Beijing, Shanghai, Singapore, Perth" },
  { offset: 7, offsetString: "UTC+07:00", names: ["ICT", "WIB"], places: "Bangkok, Jakarta, Ho Chi Minh City" },
  { offset: 6.5, offsetString: "UTC+06:30", names: ["MMT"], places: "Yangon, Cocos Islands" },
  { offset: 6, offsetString: "UTC+06:00", names: ["BST", "ALMT"], places: "Dhaka, Almaty, Omsk" },
  { offset: 5.75, offsetString: "UTC+05:45", names: ["NPT"], places: "Kathmandu (Nepal)" },
  { offset: 5.5, offsetString: "UTC+05:30", names: ["IST"], places: "New Delhi, Mumbai, Colombo" },
  { offset: 5, offsetString: "UTC+05:00", names: ["PKT", "UZT"], places: "Karachi, Tashkent, Yekaterinburg" },
  { offset: 4.5, offsetString: "UTC+04:30", names: ["AFT"], places: "Kabul (Afghanistan)" },
  { offset: 4, offsetString: "UTC+04:00", names: ["GST", "AZT"], places: "Dubai, Baku, Samara" },
  { offset: 3.5, offsetString: "UTC+03:30", names: ["IRST"], places: "Tehran (Standard Time)" },
  { offset: 3, offsetString: "UTC+03:00", names: ["MSK", "EAT"], places: "Moscow, Riyadh, Nairobi, Baghdad" },
  { offset: 2, offsetString: "UTC+02:00", names: ["EET", "SAST"], places: "Athens, Cairo, Johannesburg, Helsinki" },
  { offset: 1, offsetString: "UTC+01:00", names: ["CET", "WAT"], places: "Berlin, Paris, Rome, Lagos" },
  { offset: 0, offsetString: "UTC+00:00", names: ["GMT", "WET"], places: "London, Dublin, Lisbon, Accra" },
  { offset: -1, offsetString: "UTC-01:00", names: ["CVT", "AZOT"], places: "Cape Verde, Azores" },
  { offset: -2, offsetString: "UTC-02:00", names: ["GST"], places: "South Georgia, Sandwich Islands" },
  { offset: -3, offsetString: "UTC-03:00", names: ["ART", "BRT"], places: "Buenos Aires, Sao Paulo" },
  { offset: -3.5, offsetString: "UTC-03:30", names: ["NST"], places: "St. John's (Newfoundland)" },
  { offset: -4, offsetString: "UTC-04:00", names: ["AST", "EDT"], places: "Halifax, Santiago, Caracas" },
  { offset: -5, offsetString: "UTC-05:00", names: ["EST", "CDT"], places: "New York, Toronto, Havana, Bogota" },
  { offset: -6, offsetString: "UTC-06:00", names: ["CST", "MDT"], places: "Chicago, Mexico City, Costa Rica" },
  { offset: -7, offsetString: "UTC-07:00", names: ["MST", "PDT"], places: "Denver, Edmonton, Phoenix" },
  { offset: -8, offsetString: "UTC-08:00", names: ["PST"], places: "Los Angeles, Vancouver, Tijuana" },
  { offset: -9, offsetString: "UTC-09:00", names: ["AKST"], places: "Anchorage (Alaska)" },
  { offset: -9.5, offsetString: "UTC-09:30", names: ["MART"], places: "Marquesas Islands" },
  { offset: -10, offsetString: "UTC-10:00", names: ["HST"], places: "Honolulu, Papeete" },
  { offset: -11, offsetString: "UTC-11:00", names: ["NUT", "SST"], places: "Niue, Pago Pago" },
  { offset: -12, offsetString: "UTC-12:00", names: ["BIT"], places: "Baker Island, Howland Island" },
];
