import data0 from "./dealerMatches-1.json";
import data1 from "./dealerMatches-2.json";
import data2 from "./dealerMatches-3.json";
import data3 from "./dealerMatches-4.json";
import data4 from "./dealerMatches-5.json";

type DealerMatch = {
  source: string;
  photos: string[];
  equipment: string[];
  specs: Record<string, string>;
};

const indexedMatches: Record<string, DealerMatch> = {...data0, ...data1, ...data2, ...data3, ...data4};
export function dealerMatch(id: string) {
  return indexedMatches[id];
}
