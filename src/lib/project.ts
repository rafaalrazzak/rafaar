/** The id a project's card and its detail dialog find each other through. */
export const dialogId = (title: string) =>
  `project-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
