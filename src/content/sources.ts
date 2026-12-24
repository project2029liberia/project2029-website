import type { Source } from "./types";

export const sources = {
  constitution: {
    id: "constitution",
    title: "Constitution of the Republic of Liberia",
    publisher: "Republic of Liberia (text: Constitute Project)",
    year: 1986,
    url: "https://www.constituteproject.org/constitution/Liberia_1986.pdf",
    verified: "2026-12-24",
  },
  euEom: {
    id: "euEom",
    title: "Liberia 2023 Final Report: General Elections and Presidential Run-off",
    publisher: "European Union Election Observation Mission",
    year: 2023,
    url: "https://www.ecoi.net/en/file/local/2107059/EU+EOM+LIB+2023+Final+Report.pdf",
    verified: "2026-12-24",
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof sources;
