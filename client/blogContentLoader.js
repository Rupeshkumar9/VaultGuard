import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export function slugifyTopic(value) {
  return (
    String(value || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'general'
  );
}

export function normalizePublishedAt(value) {
  if (!value) return '2026-01-01';
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  const str = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return str.slice(0, 10);
  }
  const parsed = new Date(str);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return str;
}

export function estimateReadTime(markdownBody) {
  const words = String(markdownBody || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()!-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function parseBlogMarkdown(rawContent) {
  const parsed = matter(rawContent);
  return {
    meta: parsed.data || {},
    body: String(parsed.content || '').trim(),
  };
}

function normalizeCategoriesList(rawCategory, legacyTopics, legacyEyebrow) {
  const source = rawCategory ?? legacyTopics ?? legacyEyebrow;
  if (Array.isArray(source)) {
    const cleaned = source.map((item) => String(item).trim()).filter(Boolean);
    if (cleaned.length > 0) return cleaned;
  }
  if (typeof source === 'string' && source.trim()) {
    return [source.trim()];
  }
  return ['General'];
}

export function readAllBlogPosts(blogContentDir, { includeDrafts = false } = {}) {
  if (!fs.existsSync(blogContentDir)) return [];

  const files = fs
    .readdirSync(blogContentDir)
    .filter((fileName) => fileName.endsWith('.md'))
    .sort();

  const seenSlugs = new Map();
  const posts = [];

  for (const fileName of files) {
    const raw = fs.readFileSync(path.join(blogContentDir, fileName), 'utf-8');
    const { meta, body } = parseBlogMarkdown(raw);
    const fallbackSlug = fileName.replace(/\.md$/, '');

    if (Boolean(meta.draft) && !includeDrafts) {
      continue;
    }

    const missingFields = ['title', 'summary'].filter(
      (field) => !meta[field] || !String(meta[field]).trim()
    );
    if (!meta.category && !meta.topics && !meta.eyebrow) {
      missingFields.push('category');
    }
    if (missingFields.length > 0) {
      console.warn(
        `[blog] ${fileName} is missing recommended frontmatter field(s): ${missingFields.join(', ')}`
      );
    }

    const slug = String(meta.slug || fallbackSlug).trim();
    if (seenSlugs.has(slug)) {
      console.warn(
        `[blog] Duplicate slug "${slug}" in ${fileName} (already used by ${seenSlugs.get(slug)})`
      );
    } else {
      seenSlugs.set(slug, fileName);
    }

    const categoriesList = normalizeCategoriesList(
      meta.category,
      meta.topics,
      meta.eyebrow
    );
    const primaryCategory = categoriesList[0];
    const topicId = String(meta.topicId || slugifyTopic(primaryCategory)).trim();

    posts.push({
      fileName,
      slug,
      title: String(meta.title || fallbackSlug).trim(),
      summary: String(meta.summary || '').trim(),
      topicId,
      category: primaryCategory,
      categoriesList,
      badge: String(meta.badge || primaryCategory.toUpperCase()).trim(),
      ctaLabel: String(meta.ctaLabel || 'Read article').trim(),
      readTime: meta.readTime ? String(meta.readTime).trim() : estimateReadTime(body),
      iconKey: String(meta.iconKey || 'iconShieldCover').trim(),
      coverImage: meta.coverImage ? String(meta.coverImage).trim() : '',
      author: meta.author ? String(meta.author).trim() : '',
      publishedAt: normalizePublishedAt(meta.publishedAt),
      featured: Boolean(meta.featured),
      body,
    });
  }

  posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return posts;
}

export function readBlogIndex(blogContentDir, options = {}) {
  return readAllBlogPosts(blogContentDir, options).map((post) => {
    const meta = { ...post };
    delete meta.body;
    return meta;
  });
}
