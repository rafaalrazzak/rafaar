export type IconName =
  | "arrow-up-right"
  | "chevron-right"
  | "close"
  | "github"
  | "instagram"
  | "linkedin"
  | "mail"
  | "messages"
  | "monitor"
  | "moon"
  | "music"
  | "printer"
  | "spotify"
  | "sun"
  | "x";

export interface Link {
  name: string;
  url: string;
  icon: IconName;
  note?: string;
}

export interface Work {
  company: string;
  role: string;
  /** Working arrangement, e.g. "Remote" - shown next to the role, not as a tech tag. */
  mode?: string;
  url: string;
  logo?: string;
  /** ISO YYYY-MM-DD. Drives both the displayed year and the duration. */
  startDate: string;
  /** Display label for the end of the range. */
  end?: string;
  /** ISO YYYY-MM-DD, only for roles that have ended - its absence marks the
   *  role ongoing, which is what lets the browser keep the duration current. */
  endDate?: string;
  description: string;
  /** Stack only. The description carries the what; these carry the how. */
  tags?: readonly string[];
}

/** A screenshot in a project's detail dialog. */
export interface Shot {
  /** Path under /public. */
  src: string;
  /** Intrinsic size, so the dialog holds the space before the image loads. */
  width: number;
  height: number;
  caption: string;
  /** How it stands on its stage: as a floating window (the default), or as
   *  phones that bring their own bezels on a transparent ground. */
  frame?: "window" | "phones";
}

export interface Project {
  title: string;
  /** The full account, as the printed CV lists it. */
  description: string;
  /** One short sentence for the card. Without it the card shows the description. */
  tagline?: string;
  url: string;
  /** The cover: the project's share image, in the 1200x630 ratio. */
  thumbnail?: string;
  tags?: readonly string[];
  /** What it is and where it runs, shown with the title. */
  kind?: string;
  /** The longer account. Its presence is what gives the card a detail dialog;
   *  without it the card links straight to the project. */
  story?: string;
  shots?: readonly Shot[];
  /** Left off the printed CV to keep it to two pages. */
  hideInPrint?: boolean;
}

export interface Education {
  school: string;
  degree: string;
  /** Shown after the degree, e.g. a current GPA. */
  grade?: string;
  start: string;
  end: string;
}

export interface StackGroup {
  group: string;
  items: readonly string[];
}

export interface ResumeData {
  name: string;
  role: string;
  location: string;
  about: string;
  email: string;
  social: readonly Link[];
  elsewhere: readonly Link[];
  work: readonly Work[];
  projects: readonly Project[];
  education: readonly Education[];
  stack: readonly StackGroup[];
}
