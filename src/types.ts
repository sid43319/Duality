/** A verdict from one school of moral philosophy: -2 condemned .. +2 vindicated. */
export type Lens = -2 | -1 | 0 | 1 | 2;

export type UniverseId = 'spider' | 'bat' | 'dd' | 'sw' | 'atla' | 'hp' | 'cg' | 'cote' | 'sv' | 'xmen';

export interface Universe {
  name: string;
  sub: string;
  color: string;
  /** What kind of story it is, for newcomers: 'Anime', 'Films & animated series', 'Video game'... */
  medium: string;
  /** Short tag for chips and labels: 'Anime', 'Film', 'TV', 'Game', 'Books'. */
  kind: 'Anime' | 'Film' | 'TV' | 'Game' | 'Books' | 'Animated';
}

/**
 * One defining moment. Every number here is an input to the model;
 * nothing about a character's overall morality is set by hand.
 */
export interface Moment {
  title: string;
  when: string;
  /** Which self acted: the face they show the world, or the self they hide. */
  side: 'face' | 'mask';
  setup: string;
  choice: string;
  /** How dirty the act was: 0 clean hands .. 100 blood on them. */
  means: number;
  /** Who it served: 0 only themselves .. 100 entirely others. */
  ends: number;
  /** How cornered they were: 0 free choice .. 100 no real choice. */
  pressure: number;
  /** What it cost them personally: 0 nothing .. 100 everything. */
  cost: number;
  /** How much this moment defines them: 1 .. 5. */
  impact: 1 | 2 | 3 | 4 | 5;
  /** Consequences: did it make things better? */
  util: Lens;
  /** Duty: did it respect rules and rights, whatever the outcome? */
  duty: Lens;
  /** Virtue: is it what a good person would do? */
  virtue: Lens;
  /** The question this moment forces. */
  q: string;
  /** Which telling of the story it comes from, when a character spans several: 'The Dark Knight (2008)', 'Batman: The Animated Series'. */
  source?: string;
}

export interface Character {
  id: string;
  face: string;
  mask: string;
  universe: UniverseId;
  /** Brief introduction for readers who haven't seen this story. */
  intro: string;
  /** The philosophical question this character embodies. */
  question: string;
  /** The wound that drives them. */
  wound: string;
  moments: Moment[];
  /** A headline character: graded in depth and featured across the site. */
  spotlight?: boolean;
  extended?: boolean;
  /** The tellings this file draws on, in the order the site lists them. Moments name theirs in `source`. */
  versions?: string[];
}
