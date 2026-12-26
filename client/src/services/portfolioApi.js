import { projectCovers } from '../../../shared/content.js';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const isText = (value) => typeof value === 'string' && value.trim().length > 0;
const isHttps = (value) => {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};
const validators = {
  projects: (item) =>
    item &&
    ['slug', 'title', 'description', 'label'].every((key) => isText(item[key])) &&
    isHttps(item.url) &&
    projectCovers.includes(item.cover),
  services: (item) =>
    item &&
    ['slug', 'title', 'description'].every((key) => isText(item[key])) &&
    Array.isArray(item.tags) &&
    item.tags.every(isText),
};

/** Reject malformed API content so an unavailable or invalid response cannot break the page. */
export async function fetchPortfolioContent(resource, signal) {
  const response = await fetch(`${API_BASE}/api/${resource}`, { signal });
  if (!response.ok) throw new Error(`Content request failed (${response.status})`);
  const payload = await response.json();
  if (
    !Array.isArray(payload.data) ||
    !payload.data.length ||
    !payload.data.every(validators[resource])
  ) {
    throw new Error(`Invalid ${resource} response`);
  }
  return payload.data;
}
