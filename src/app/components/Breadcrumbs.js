import Link from 'next/link';
import JsonLd from './JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo/schema';

export default function Breadcrumbs({ items }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(items)} />
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.path}>
                {isLast ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <>
                    <Link href={item.path}>{item.name}</Link>
                    <span className="breadcrumbs-sep" aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
