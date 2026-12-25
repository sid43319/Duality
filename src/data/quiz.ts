import type { Ratings } from '../modelV3';
import { personal } from './quiz/personal';
import { small } from './quiz/small';
import { stakes } from './quiz/stakes';

/**
 * The test: you stand where a character stood and choose. One option is what they actually did.
 * Its v3 ratings come from their own decision, matched by title. The other two are roads not taken,
 * rated on the same scale (see SCORING.md) as the likely result of that choice.
 * State a consequential motive in the option itself. A violent method is already
 * scored as harm. Only score malice when suffering is part of the stated aim.
 * Compare alternatives at the same instant, including any impaired agency.
 */

export interface QuizOption {
  text: string;
  /** What it costs, or who pays for it. Shown after choosing. */
  cost: string;
  /** Harm, benefit, self-interest, benevolence, malice, agency, necessity, awareness, sacrifice, rights. */
  ratings: Ratings;
}

export interface Scenario {
  /** Character id. */
  id: string;
  /** Title of the character's decision, which supplies the picture, the question and the canon ratings. */
  moment: string;
  /** Stills to use before and after choosing, when the decision's own picture is wrong or gives it away. */
  art?: [before: number, after: number];
  /** The setup, told to you. */
  you: string;
  /** What the character actually did, phrased as an option. */
  canon: Omit<QuizOption, 'ratings'>;
  alts: [QuizOption, QuizOption];
}

/**
 * Three parts, from small choices to life and death. Everyone answers a few of each, so a result can say
 * whether somebody changes when it gets personal. One scene for every character on the site.
 */
export const ACTS = [
  { name: 'Small choices', when: 'when little was at stake', scenes: small },
  { name: 'It gets personal', when: 'when it got personal', scenes: personal },
  { name: 'Everything at stake', when: 'when lives were at stake', scenes: stakes },
];
export const PER_ACT = 5;
export const SCENARIOS = ACTS.flatMap(a => a.scenes);
