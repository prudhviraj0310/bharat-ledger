import type { IndicatorPoint } from "@/lib/types";

export const indicatorSeries: IndicatorPoint[] = [
  {
    year: "2014",
    petrolDelhi: 72.3,
    petrolNepal: 74.1,
    cpiInflation: 6.7,
    unemployment: 5.4,
    lpgCylinder: 414
  },
  {
    year: "2016",
    petrolDelhi: 59.6,
    petrolNepal: 65.4,
    cpiInflation: 4.9,
    unemployment: 5.5,
    lpgCylinder: 548
  },
  {
    year: "2018",
    petrolDelhi: 78.4,
    petrolNepal: 72.6,
    cpiInflation: 3.9,
    unemployment: 5.3,
    lpgCylinder: 809
  },
  {
    year: "2020",
    petrolDelhi: 83.7,
    petrolNepal: 81.8,
    cpiInflation: 6.2,
    unemployment: 8.0,
    lpgCylinder: 694
  },
  {
    year: "2022",
    petrolDelhi: 96.7,
    petrolNepal: 100.4,
    cpiInflation: 6.7,
    unemployment: 7.3,
    lpgCylinder: 1053
  },
  {
    year: "2024",
    petrolDelhi: 94.7,
    petrolNepal: 101.8,
    cpiInflation: 5.4,
    unemployment: 6.6,
    lpgCylinder: 803
  }
];

export const indicatorCaveat =
  "Demo values are shaped for product design. Production must ingest city-wise daily fuel prices from official oil-marketing or PPAC sources, Nepal Oil Corporation prices, RBI/MOSPI macro data, and preserve exact retrieval timestamps.";
