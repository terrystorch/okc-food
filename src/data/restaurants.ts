export type Vibe = "date-night" | "casual" | "quick-lunch" | "celebratory" | "brunch";
export type Cuisine = "mexican" | "italian" | "japanese" | "american" | "indian" | "mediterranean" | "thai" | "bbq" | "seafood" | "pizza" | "burgers" | "steakhouse";
export type Neighborhood = "midtown" | "downtown" | "bricktown" | "northwest" | "northeast" | "southside" | "capitol-district" | "midwest-city" | "edmond" | "yukon" | "moore" | "norman";
export type PriceRange = "$" | "$$" | "$$$" | "$$$$";

export interface Restaurant {
  id: string;
  name: string;
  cuisine: Cuisine[];
  price: PriceRange;
  neighborhood: Neighborhood;
  vibes: Vibe[];
  patio: boolean;
  address: string;
  phone?: string;
  website?: string;
  notes?: string;
  googlePlaceId?: string;
  curated: true;
}

export const curatedRestaurants: Restaurant[] = [
  {
    id: "vast",
    name: "Vast",
    cuisine: ["american", "steakhouse"],
    price: "$$$$",
    neighborhood: "downtown",
    vibes: ["date-night", "celebratory"],
    patio: false,
    address: "333 W Sheridan Ave, Oklahoma City, OK 73102",
    website: "https://vastokc.com",
    curated: true,
  },
  {
    id: "stella-moderno",
    name: "Stella Modern Italian Cuisine",
    cuisine: ["italian"],
    price: "$$$",
    neighborhood: "midtown",
    vibes: ["date-night", "celebratory"],
    patio: true,
    address: "1201 N Walker Ave, Oklahoma City, OK 73103",
    curated: true,
  },
  {
    id: "red-cup",
    name: "Red Cup",
    cuisine: ["american"],
    price: "$",
    neighborhood: "midtown",
    vibes: ["casual", "brunch", "quick-lunch"],
    patio: true,
    address: "3122 N Classen Blvd, Oklahoma City, OK 73118",
    curated: true,
  },
  {
    id: "cheever-s",
    name: "Cheever's Cafe",
    cuisine: ["american"],
    price: "$$",
    neighborhood: "midtown",
    vibes: ["casual", "date-night", "brunch"],
    patio: true,
    address: "2409 N Hudson Ave, Oklahoma City, OK 73103",
    curated: true,
  },
  {
    id: "cattlemen-s",
    name: "Cattlemen's Steakhouse",
    cuisine: ["steakhouse", "american"],
    price: "$$",
    neighborhood: "bricktown",
    vibes: ["date-night", "celebratory", "casual"],
    patio: false,
    address: "1309 S Agnew Ave, Oklahoma City, OK 73108",
    curated: true,
  },
  {
    id: "musashi",
    name: "Musashi's Japanese Steakhouse",
    cuisine: ["japanese"],
    price: "$$",
    neighborhood: "northwest",
    vibes: ["celebratory", "casual", "date-night"],
    patio: false,
    address: "7007 N May Ave, Oklahoma City, OK 73116",
    curated: true,
  },
  {
    id: "gopuram",
    name: "Gopuram Taste of India",
    cuisine: ["indian"],
    price: "$$",
    neighborhood: "northwest",
    vibes: ["casual", "quick-lunch"],
    patio: false,
    address: "4513 N Western Ave, Oklahoma City, OK 73118",
    curated: true,
  },
  {
    id: "republic-gastropub",
    name: "Republic Gastropub",
    cuisine: ["american", "burgers"],
    price: "$$",
    neighborhood: "midtown",
    vibes: ["casual", "quick-lunch"],
    patio: true,
    address: "1 NE 2nd St, Oklahoma City, OK 73104",
    curated: true,
  },
  {
    id: "taco-tuesday",
    name: "Tamashii Ramen House",
    cuisine: ["japanese"],
    price: "$",
    neighborhood: "midtown",
    vibes: ["casual", "quick-lunch"],
    patio: false,
    address: "2516 N Military Ave, Oklahoma City, OK 73106",
    curated: true,
  },
  {
    id: "leo-s",
    name: "Leo's BBQ",
    cuisine: ["bbq"],
    price: "$",
    neighborhood: "northeast",
    vibes: ["casual", "quick-lunch"],
    patio: false,
    address: "3631 N Eastern Ave, Oklahoma City, OK 73111",
    curated: true,
    notes: "OKC institution. Get the ribs.",
  },
  {
    id: "la-azteca",
    name: "La Azteca",
    cuisine: ["mexican"],
    price: "$",
    neighborhood: "southside",
    vibes: ["casual", "quick-lunch"],
    patio: false,
    address: "2804 SW 29th St, Oklahoma City, OK 73119",
    curated: true,
    notes: "OKC Mexican institution. Cash only.",
  },
  {
    id: "hamilton-superette",
    name: "Hamilton Superette",
    cuisine: ["american", "burgers"],
    price: "$$",
    neighborhood: "northwest",
    vibes: ["casual", "date-night"],
    patio: true,
    address: "1220 NW 122nd St, Oklahoma City, OK 73114",
    curated: true,
  },
  {
    id: "taco-nation",
    name: "Taco Nation",
    cuisine: ["mexican"],
    price: "$",
    neighborhood: "northwest",
    vibes: ["casual", "quick-lunch"],
    patio: false,
    address: "6418 N May Ave, Oklahoma City, OK 73116",
    curated: true,
  },
  {
    id: "meddys",
    name: "Meddys",
    cuisine: ["mediterranean"],
    price: "$",
    neighborhood: "northwest",
    vibes: ["casual", "quick-lunch"],
    patio: false,
    address: "5839 NW Expressway, Oklahoma City, OK 73132",
    curated: true,
  },
  {
    id: "bedlam-bbq",
    name: "Bedlam BBQ",
    cuisine: ["bbq"],
    price: "$$",
    neighborhood: "capitol-district",
    vibes: ["casual", "quick-lunch"],
    patio: false,
    address: "1226 NE 23rd St, Oklahoma City, OK 73111",
    curated: true,
  },
  {
    id: "the-lounge",
    name: "The Lounge",
    cuisine: ["american"],
    price: "$$",
    neighborhood: "edmond",
    vibes: ["casual", "date-night"],
    patio: false,
    address: "2nd St, Edmond, OK 73003",
    curated: true,
  },
];

export const CUISINES: { value: Cuisine; label: string }[] = [
  { value: "american", label: "American" },
  { value: "bbq", label: "BBQ" },
  { value: "burgers", label: "Burgers" },
  { value: "indian", label: "Indian" },
  { value: "italian", label: "Italian" },
  { value: "japanese", label: "Japanese" },
  { value: "mediterranean", label: "Mediterranean" },
  { value: "mexican", label: "Mexican" },
  { value: "pizza", label: "Pizza" },
  { value: "seafood", label: "Seafood" },
  { value: "steakhouse", label: "Steakhouse" },
  { value: "thai", label: "Thai" },
];

export const VIBES: { value: Vibe; label: string; emoji: string }[] = [
  { value: "date-night", label: "Date Night", emoji: "🕯️" },
  { value: "casual", label: "Casual", emoji: "😊" },
  { value: "quick-lunch", label: "Quick Lunch", emoji: "⚡" },
  { value: "celebratory", label: "Celebratory", emoji: "🎉" },
  { value: "brunch", label: "Brunch", emoji: "🥂" },
];

export const NEIGHBORHOODS: { value: Neighborhood; label: string }[] = [
  { value: "midtown", label: "Midtown" },
  { value: "downtown", label: "Downtown" },
  { value: "bricktown", label: "Bricktown" },
  { value: "northwest", label: "Northwest OKC" },
  { value: "northeast", label: "Northeast OKC" },
  { value: "southside", label: "Southside" },
  { value: "capitol-district", label: "Capitol District" },
  { value: "midwest-city", label: "Midwest City" },
  { value: "edmond", label: "Edmond" },
  { value: "yukon", label: "Yukon" },
  { value: "moore", label: "Moore" },
  { value: "norman", label: "Norman" },
];
