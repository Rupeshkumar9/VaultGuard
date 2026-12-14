import blogIndex from 'virtual:blog-index';

// Lazy per-post body chunks: Vite parses frontmatter at build time and emits only the Markdown body.
const bodyLoaders = import.meta.glob('../content/blog/*.md', {
  query: '?blog-body',
  import: 'default',
});

function slugifyTopic(value) {
  return (
    String(value || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'general'
  );
}

export function getAllBlogPosts() {
  return blogIndex;
}

export function getPostCategoryEntries(post) {
  const list =
    Array.isArray(post.categoriesList) && post.categoriesList.length > 0
      ? post.categoriesList
      : [post.category || post.badge || 'General'];

  return list.map((label, index) => ({
    id: index === 0 && post.topicId ? post.topicId : slugifyTopic(label),
    label,
  }));
}

export function getBlogCategories() {
  const categoryMap = new Map();

  for (const post of blogIndex) {
    const entries = getPostCategoryEntries(post);
    const seenInPost = new Set();

    for (const entry of entries) {
      if (seenInPost.has(entry.id)) continue;
      seenInPost.add(entry.id);

      const existing = categoryMap.get(entry.id);
      if (existing) {
        existing.count += 1;
      } else {
        categoryMap.set(entry.id, { id: entry.id, label: entry.label, count: 1 });
      }
    }
  }

  return Array.from(categoryMap.values()).sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    return a.label.localeCompare(b.label);
  });
}

export function getFeaturedBlogPost() {
  return blogIndex.find((post) => post.featured) || blogIndex[0] || null;
}

export function getArchiveBlogPosts() {
  const featured = getFeaturedBlogPost();
  if (!featured) return blogIndex;
  return blogIndex.filter((post) => post.slug !== featured.slug);
}

export function formatBlogDate(isoDate) {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function getBlogPostMeta(slug) {
  return blogIndex.find((post) => post.slug === slug) || null;
}

export function getEmbeddedBlogPost(slug) {
  if (typeof document === 'undefined') return null;
  const el = document.getElementById('__VG_BLOG_POST__');
  if (!el || !el.textContent) return null;

  try {
    const parsed = JSON.parse(el.textContent);
    if (parsed && parsed.slug === slug && typeof parsed.body === 'string') {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export async function loadBlogPost(slug) {
  const meta = getBlogPostMeta(slug);
  if (!meta) return null;

  const loaderKey = `../content/blog/${meta.fileName}`;
  const loader = bodyLoaders[loaderKey];
  if (!loader) return null;

  const body = await loader();
  return { ...meta, body: typeof body === 'string' ? body : '' };
}
