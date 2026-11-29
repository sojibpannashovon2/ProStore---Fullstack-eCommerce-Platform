import "server-only"

export interface BdDivision {
  name: string
  districts: string[]
}

// Minimal cascading dataset (Division -> District). Thana/Upazila can be
// extended per district; courier zone mapping is derived from the district.
export const BD_DIVISIONS: BdDivision[] = [
  { name: "Dhaka", districts: ["Dhaka", "Gazipur", "Narsingdi", "Manikganj", "Munshiganj", "Tangail"] },
  { name: "Chattogram", districts: ["Chattogram", "Cox's Bazar", "Cumilla", "Brahmanbaria", "Feni"] },
  { name: "Rajshahi", districts: ["Rajshahi", "Bogura", "Pabna", "Sirajganj", "Natore"] },
  { name: "Khulna", districts: ["Khulna", "Satkhira", "Bagerhat", "Jessore", "Magura"] },
  { name: "Barishal", districts: ["Barishal", "Patuakhali", "Bhola", "Pirojpur"] },
  { name: "Sylhet", districts: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"] },
  { name: "Rangpur", districts: ["Rangpur", "Dinajpur", "Kurigram", "Gaibandha"] },
  { name: "Mymensingh", districts: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"] },
]

export type CourierZone = "inside_dhaka" | "sub_dhaka" | "outside_dhaka"

export function getDivisions(): string[] {
  return BD_DIVISIONS.map((d) => d.name)
}

export function getDistricts(division: string): string[] {
  return BD_DIVISIONS.find((d) => d.name === division)?.districts ?? []
}

export function getZoneForDistrict(district: string): CourierZone {
  if (district === "Dhaka") return "inside_dhaka"
  if (["Gazipur", "Narsingdi", "Manikganj", "Munshiganj"].includes(district))
    return "sub_dhaka"
  return "outside_dhaka"
}

export function isValidBdPhone(phone: string): boolean {
  return /^01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""))
}