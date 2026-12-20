export interface Page {
  id: string;
  label: string;
  html: string;
  parent?: string;
}

export interface Site {
  title: string;
  subtitle: string;
  credit: string;
  lang: string;
  tr: Record<string, string>;
  pages: Page[];
}
