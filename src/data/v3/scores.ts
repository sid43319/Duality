import type { Ratings } from '../../modelV3';

// Harm, benefit, self-interest, benevolence, malice | agency, necessity, awareness, sacrifice, rights.
export type Scores = Record<string, [title: string, ratings: Ratings, rationale: string][]>;
