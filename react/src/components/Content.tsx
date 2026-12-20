interface Props {
  html: string;
}

export function Content({ html }: Props) {
  return <main className="site-content" dangerouslySetInnerHTML={{ __html: html }} />;
}
