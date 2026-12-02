/**
 * Pure helper utilities for filtering projects, building mailto links,
 * and resolving navigation or theme preferences.
 */

export function filterProjectsByCategory(projects, category) {
  if (!Array.isArray(projects)) return [];
  if (!category || category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getCategoryCounts(projects, categories) {
  const counts = {};
  const list = Array.isArray(projects) ? projects : [];
  const cats = Array.isArray(categories) ? categories : [];

  for (const cat of cats) {
    counts[cat] = cat === 'All' ? list.length : list.filter((p) => p.category === cat).length;
  }
  return counts;
}

export function buildMailtoUrl({ to, subject = '', body = '', senderName = '', senderEmail = '' }) {
  const cleanTo = String(to || '').trim();
  const formattedSubject = subject.trim() || 'Portfolio Inquiry';
  const bodyLines = [];

  if (senderName.trim()) {
    bodyLines.push(`From: ${senderName.trim()}`);
  }
  if (senderEmail.trim()) {
    bodyLines.push(`Reply-To: ${senderEmail.trim()}`);
  }
  if (bodyLines.length > 0 && body.trim()) {
    bodyLines.push('');
  }
  if (body.trim()) {
    bodyLines.push(body.trim());
  }

  const params = new URLSearchParams();
  params.set('subject', formattedSubject);
  if (bodyLines.length > 0) {
    params.set('body', bodyLines.join('\n'));
  }

  return `mailto:${cleanTo}?${params.toString()}`;
}

export function getNextTheme(currentTheme) {
  return currentTheme === 'dark' ? 'light' : 'dark';
}
