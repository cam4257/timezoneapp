export interface TimeZoneEntry {
  offset: number; // Offset in hours (e.g., 5.5 for UTC+5:30)
  offsetString: string; // e.g., "UTC+05:30"
  names: string[]; // e.g., ["IST", "India Standard Time"]
  places: string; // e.g., "Mumbai, New Delhi, Colombo"
}

export interface UserLocation {
  offset: number;
  label: string;
}
