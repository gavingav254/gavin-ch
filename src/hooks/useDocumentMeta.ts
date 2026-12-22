import { useEffect } from 'react';

interface DocumentMeta {
  title: string;
  description: string;
  /** Path relative to the site root, e.g. "/work/ultron". */
  path: string;
}

function setMeta(selector: string, attribute: 'content' | 'href', value: string) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

/** Keeps the document title, description, canonical and social tags in step with the current route. */
export function useDocumentMeta({ title, description, path }: DocumentMeta) {
  useEffect(() => {
    const origin = 'https://gavinchesebe.vercel.app';
    const url = `${origin}${path}`;

    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
  }, [title, description, path]);
}
