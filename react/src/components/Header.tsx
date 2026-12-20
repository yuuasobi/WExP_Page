interface Props {
  title: string;
  subtitle: string;
  langLabel: string;
  onLang: () => void;
}

export function Header({ title, subtitle, langLabel, onLang }: Props) {
  return (
    <header className="site-header">
      {title && <h1 data-t={title}>{title}</h1>}
      {subtitle && <p data-t={subtitle}>{subtitle}</p>}
      <button type="button" className="dw-lang" onClick={onLang}>{langLabel}</button>
    </header>
  );
}
