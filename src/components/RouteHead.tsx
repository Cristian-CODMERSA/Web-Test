import { Helmet } from "react-helmet-async";

type MetaItem = Record<string, string>;
type LinkItem = Record<string, string>;

interface Props {
  meta?: MetaItem[];
  links?: LinkItem[];
  canonicalBase?: string;
}

const BASE = "https://codimersahn.com";

export function RouteHead({ meta = [], links = [] }: Props) {
  return (
    <Helmet>
      {meta.map((m, i) => {
        if (m.title) return <title key={i}>{m.title}</title>;
        if (m.charSet) return <meta key={i} charSet={m.charSet} />;
        if (m.name) return <meta key={i} name={m.name} content={m.content ?? ""} />;
        if (m.property) {
          const content = m.property === "og:url" && m.content?.startsWith("/")
            ? BASE + m.content
            : m.content ?? "";
          return <meta key={i} property={m.property} content={content} />;
        }
        return null;
      })}
      {links.map((l, i) => {
        if (l.rel === "canonical" && l.href?.startsWith("/")) {
          return <link key={i} rel="canonical" href={BASE + l.href} />;
        }
        return <link key={i} {...l} />;
      })}
    </Helmet>
  );
}
