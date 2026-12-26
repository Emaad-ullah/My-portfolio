import { useEffect, useState } from 'react';
import { projects, services } from '../../../shared/content.js';
import { fetchPortfolioContent } from '../services/portfolioApi';

// Keep hero links and service titles in sync even before a new database seed.
function mergeServices(records) {
  const published = new Map(records.map((record) => [record.slug, record]));
  const featured = services.map((service) => {
    const record = published.get(service.slug);
    published.delete(service.slug);
    return record ? { ...record, title: service.title } : service;
  });
  return [...featured, ...published.values()];
}

function includeNewProjects(records) {
  const published = new Set(records.map(({ slug }) => slug));
  return [...records, ...projects.filter(({ slug }) => !published.has(slug))];
}

export default function usePortfolioContent() {
  const [content, setContent] = useState({ projects, services });
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    const requests = ['projects', 'services'].map(async (resource) => {
      try {
        const records = await fetchPortfolioContent(resource, controller.signal);
        if (controller.signal.aborted) return;
        const items =
          resource === 'projects' ? includeNewProjects(records) : mergeServices(records);
        setContent((current) => ({ ...current, [resource]: items }));
      } catch {
        // Keep independently seeded content if a request fails or is cancelled.
      }
    });
    Promise.all(requests).finally(() => window.clearTimeout(timeout));
    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, []);
  return content;
}
