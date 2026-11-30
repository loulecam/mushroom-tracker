export interface Mushroom {
  id?: number;
  name: string;
  scientificName: string;
  description: string;
  edibility: 'EDIBLE' | 'INEDIBLE' | 'TOXIC' | 'UNKNOWN';
  season: 'SPRING' | 'SUMMER' | 'AUTUMN' | 'WINTER';
}