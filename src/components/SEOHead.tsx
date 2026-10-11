import React, { useEffect } from 'react';
import { MedicalTool } from '../types';
import approvedRouteList from '../../scripts/seo-approved-routes.json';
import clinicalApprovals from '../../scripts/clinical-approvals.json';
import { hasSpecificInterface, isReleaseCandidate } from '../data/availability';
const approvedRoutes = new Set<string>(approvedRouteList as string[]);
// Client-side robots must enforce the SAME clinical sign-off as the static generator.
// A route being added to seo-approved-routes.json alone is NEVER authorization.
const signedRoutes = new Set((clinicalApprovals as Array<{
  route:string;reviewer?:string;date?:string;clinicalChecked?:boolean;licenseChecked?:boolean;editorialChecked?:boolean
}>).filter(a=>a.reviewer?.trim() && /^\d{4}-\d{2}-\d{2}$/.test(a.date??'')
  && a.clinicalChecked===true && a.licenseChecked===true && a.editorialChecked===true).map(a=>a.route));

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  tool?: MedicalTool;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalUrl,
  tool
}) => {
  const pageTitle = tool 
    ? `${tool.name} — All Medical Tools` 
    : (title ? `${title} — All Medical Tools` : 'All Medical Tools — Medical tools. Faster decisions.');

  const pageDescription = tool 
    ? (!hasSpecificInterface(tool.slug) ? 'Ficha en desarrollo. Cálculo no disponible ni validado clínicamente.' : 'Herramienta con interfaz disponible pero pendiente de revisión clínica independiente. No usar para decisiones médicas.') 
    : (description || 'Clinical calculators, medical scores, converters and medical research tools for healthcare professionals, residents and students.');

  // Uniform canonical for every tool; old category/tool routes remain as working aliases.
  const SITE_URL = 'https://all-medical-tools-v27.pages.dev';

const pageCanonical = tool
  ? `${SITE_URL}/calculadoras/${tool.slug}`
  : (canonicalUrl || `${SITE_URL}/`);

  useEffect(() => {
    document.title = pageTitle;

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', pageDescription);

    // Keep unverified draft tools out of search indexing.
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) { robots = document.createElement('meta'); robots.setAttribute('name', 'robots'); document.head.appendChild(robots); }
    // Indexing is an explicit editorial approval, not inferred from a legacy published flag.
    const isHomepage =
  !tool &&
  new URL(pageCanonical).pathname === '/' &&
  window.location.pathname === '/';

const approvedTool = Boolean(
  tool &&
  isReleaseCandidate(tool.slug) &&
  approvedRoutes.has(new URL(pageCanonical).pathname) &&
  signedRoutes.has(new URL(pageCanonical).pathname)
);

robots.setAttribute(
  'content',
  isHomepage || approvedTool ? 'index, follow' : 'noindex, follow'
);
    // Update OpenGraph
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', pageDescription);

    // Update Canonical URL link tag
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', pageCanonical);

    // Inject JSON-LD structured data
    const existingScript = document.getElementById('jsonld-schema');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.id = 'jsonld-schema';
    script.type = 'application/ld+json';

    const schemaData = tool
      ? {
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: tool.name,
          headline: tool.seoTitle,
          description: pageDescription,
          url: pageCanonical,
          audience: {
            '@type': 'MedicalAudience',
            audienceType: 'Clinicians, Medical Students, Healthcare Professionals'
          },
          about: {
            '@type': 'MedicalEntity',
            name: tool.name,
            alternateName: tool.shortName,
            description: pageDescription
          }
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: pageTitle,
          description: pageDescription,
          url: pageCanonical
        };

    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById('jsonld-schema');
      if (s) s.remove();
    };
  }, [pageTitle, pageDescription, pageCanonical, tool]);

  return null;
};
