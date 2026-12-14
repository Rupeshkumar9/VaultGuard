import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowRight, ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import MarketingHeader from '../components/marketing/MarketingHeader';
import MarketingFooter from '../components/marketing/MarketingFooter';
import BlogCoverArt from '../components/marketing/BlogCoverArt';
import {
  formatBlogDate,
  getAllBlogPosts,
  getArchiveBlogPosts,
  getBlogCategories,
  getFeaturedBlogPost,
  getPostCategoryEntries,
} from '../utils/blogLoader';
import { checkPublicAuthStatus } from '../utils/publicAuthCheck';

const POSTS_PER_PAGE = 9;
const INITIAL_VISIBLE_CATEGORIES = 6;

function filterVisibleArticles({
  allArticles,
  archiveArticles,
  selectedCategory,
  normalizedQuery,
}) {
  if (selectedCategory === 'all' && !normalizedQuery) {
    return archiveArticles;
  }

  return allArticles.filter((article) => {
    const postCategories = getPostCategoryEntries(article);
    if (
      selectedCategory !== 'all' &&
      !postCategories.some((entry) => entry.id === selectedCategory)
    ) {
      return false;
    }
    if (!normalizedQuery) return true;

    const searchable = [
      article.title,
      article.summary,
      article.badge,
      article.author,
      ...postCategories.map((entry) => entry.label),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [categoriesExpanded, setCategoriesExpanded] = useState(false);

  const allArticles = getAllBlogPosts();
  const featuredArticle = getFeaturedBlogPost();
  const archiveArticles = getArchiveBlogPosts();
  const blogCategories = getBlogCategories();

  const validCategoryIds = new Set(blogCategories.map((cat) => cat.id));
  const categoryLabels = Object.fromEntries(
    blogCategories.map((cat) => [cat.id, cat.label])
  );

  const rawCategory =
    searchParams.get('category') || searchParams.get('topic') || 'all';
  const selectedCategory = validCategoryIds.has(rawCategory)
    ? rawCategory
    : 'all';
  const searchQuery = searchParams.get('q') || '';
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltered = selectedCategory !== 'all' || normalizedQuery.length > 0;
  const filterKey = `${selectedCategory}::${normalizedQuery}`;

  const [pagination, setPagination] = useState({
    key: filterKey,
    limit: POSTS_PER_PAGE,
  });
  const currentLimit =
    pagination.key === filterKey ? pagination.limit : POSTS_PER_PAGE;

  const visibleArticles = filterVisibleArticles({
    allArticles,
    archiveArticles,
    selectedCategory,
    normalizedQuery,
  });
  const displayedArticles = visibleArticles.slice(0, currentLimit);
  const remainingCount = Math.max(
    0,
    visibleArticles.length - displayedArticles.length
  );
  const nextBatchCount = Math.min(POSTS_PER_PAGE, remainingCount);

  const baseCategories = blogCategories.slice(0, INITIAL_VISIBLE_CATEGORIES);
  const activeExtraCategory =
    selectedCategory !== 'all' &&
    !baseCategories.some((cat) => cat.id === selectedCategory)
      ? blogCategories.find((cat) => cat.id === selectedCategory) || null
      : null;
  const collapsedCategories = activeExtraCategory
    ? [...baseCategories, activeExtraCategory]
    : baseCategories;
  const displayedCategories = categoriesExpanded
    ? blogCategories
    : collapsedCategories;
  const hiddenCategoryCount = Math.max(
    0,
    blogCategories.length - collapsedCategories.length
  );
  const canToggleCategories = categoriesExpanded
    ? blogCategories.length > collapsedCategories.length
    : hiddenCategoryCount > 0;

  useEffect(() => {
    document.title = 'The VaultGuard Journal — Security Guides & Product Updates';
  }, []);

  useEffect(() => {
    let cancelled = false;
    checkPublicAuthStatus().then((authenticated) => {
      if (!cancelled) {
        setIsLoggedIn(authenticated);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const updateFilters = (nextCategory, nextQuery) => {
    const next = new URLSearchParams(searchParams);
    next.delete('topic');
    if (nextCategory && nextCategory !== 'all') {
      next.set('category', nextCategory);
    } else {
      next.delete('category');
    }

    if (nextQuery && nextQuery.trim()) {
      next.set('q', nextQuery);
    } else {
      next.delete('q');
    }

    setSearchParams(next, { replace: true });
  };

  const handleCategoryClick = (categoryId) => {
    const nextCategory = categoryId === selectedCategory ? 'all' : categoryId;
    updateFilters(nextCategory, searchQuery);
  };

  const handleSearchChange = (event) => {
    updateFilters(selectedCategory, event.target.value);
  };

  const resetFilters = () => {
    updateFilters('all', '');
  };

  const handleShowMore = () => {
    setPagination({
      key: filterKey,
      limit: currentLimit + POSTS_PER_PAGE,
    });
  };

  const showFeaturedSpotlight = Boolean(!isFiltered && featuredArticle);
  const activeCategoryLabel =
    selectedCategory === 'all'
      ? null
      : categoryLabels[selectedCategory] || selectedCategory;

  return (
    <div className="min-h-screen w-full bg-vg-canvas text-vg-text-primary flex flex-col">
      <MarketingHeader variant="blog" />

      <main className="flex-1">
        {/* Compact Editorial Header + Search */}
        <section className="w-full bg-vg-canvas py-10 sm:py-12 border-b border-vg-border-header">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-[78px]">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="flex flex-col items-start gap-2.5 max-w-[740px]">
                <p className="text-[11px] font-semibold tracking-[1.1px] text-vg-teal uppercase">
                  THE VAULTGUARD JOURNAL
                </p>
                <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.1] tracking-tight text-vg-text-primary">
                  Security, explained without the noise.
                </h1>
                <p className="text-[15px] lg:text-[16px] leading-[1.55] text-vg-text-secondary">
                  Practical guidance, product notes, and open-source insights for a more considered digital life.
                </p>
              </div>

              {/* Search box */}
              <div className="w-full lg:w-[320px] shrink-0">
                <label htmlFor="blog-search" className="sr-only">
                  Search journal articles
                </label>
                <div className="relative flex items-center">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 size-4 text-vg-text-muted"
                  />
                  <input
                    id="blog-search"
                    type="search"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Search guides, updates, categories..."
                    className="h-[42px] w-full rounded-[12px] border border-vg-border bg-vg-surface pl-10 pr-9 text-[13px] text-vg-text-primary placeholder:text-vg-text-muted focus:border-vg-teal focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => updateFilters(selectedCategory, '')}
                      aria-label="Clear search"
                      className="absolute right-2.5 inline-flex size-6 items-center justify-center rounded-md text-vg-text-muted hover:text-vg-text-primary cursor-pointer"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Spotlight (shown when viewing All without search) */}
        {showFeaturedSpotlight && (
          <section className="w-full bg-vg-canvas pt-8 pb-2 sm:pt-10 sm:pb-4">
            <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-[78px]">
              <Link
                to={`/blog/${featuredArticle.slug}`}
                className="group grid grid-cols-1 md:grid-cols-[44%_1fr] items-center gap-6 lg:gap-10 rounded-[20px] border border-vg-border bg-vg-surface p-5 sm:p-6 lg:p-7 hover:border-vg-teal/60 hover:bg-vg-raised/40 transition-all"
              >
                <BlogCoverArt
                  topicId={featuredArticle.topicId}
                  iconKey={featuredArticle.iconKey}
                  badge={featuredArticle.badge}
                  coverImage={featuredArticle.coverImage}
                  title={featuredArticle.title}
                  size="featured"
                />

                <div className="flex flex-col items-start gap-3">
                  <div className="flex flex-wrap items-center gap-2.5 text-[12px]">
                    <span className="inline-flex h-[22px] items-center rounded-full border border-[#244954] bg-vg-teal-soft px-2.5 text-[11px] font-semibold tracking-[0.6px] text-vg-teal uppercase">
                      Featured
                    </span>
                    <span className="text-vg-text-muted">
                      {formatBlogDate(featuredArticle.publishedAt)}
                    </span>
                    <span className="text-vg-text-muted">·</span>
                    <span className="text-vg-text-muted">{featuredArticle.readTime}</span>
                  </div>

                  <h2 className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold leading-[1.18] text-vg-text-primary group-hover:text-vg-teal transition-colors">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-[14px] sm:text-[15px] leading-[1.6] text-vg-text-secondary max-w-[660px]">
                    {featuredArticle.summary}
                  </p>

                  <span className="pt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-vg-teal">
                    <span>
                      {featuredArticle.ctaLabel && featuredArticle.ctaLabel !== 'Read article'
                        ? featuredArticle.ctaLabel
                        : 'Read featured guide'}
                    </span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* Horizontal Categories Filter Bar + Full-Width 3-Column Article Grid */}
        <section className="w-full bg-vg-canvas py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-[78px] space-y-6">
            {/* Horizontal Categories Bar (Single row by default + Expand Toggle) */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => updateFilters('all', searchQuery)}
                aria-pressed={selectedCategory === 'all'}
                className={`inline-flex h-[36px] items-center gap-2 rounded-full border px-4 text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === 'all'
                    ? 'border-vg-teal bg-vg-teal text-vg-canvas'
                    : 'border-vg-border bg-vg-surface text-vg-text-secondary hover:border-vg-teal/60 hover:text-vg-text-primary'
                }`}
              >
                <span>All</span>
                <span
                  className={`text-[11px] font-bold ${
                    selectedCategory === 'all' ? 'text-vg-canvas/80' : 'text-vg-text-muted'
                  }`}
                >
                  {allArticles.length}
                </span>
              </button>

              {displayedCategories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryClick(cat.id)}
                    aria-pressed={isActive}
                    className={`inline-flex h-[36px] items-center gap-2 rounded-full border px-4 text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'border-vg-teal bg-vg-teal text-vg-canvas'
                        : 'border-[#244954] bg-vg-teal-soft text-vg-teal hover:border-vg-teal/70'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[11px] font-bold ${
                        isActive ? 'text-vg-canvas/80' : 'text-vg-teal/75'
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}

              {canToggleCategories && (
                <button
                  type="button"
                  onClick={() => setCategoriesExpanded((prev) => !prev)}
                  aria-expanded={categoriesExpanded}
                  className="inline-flex h-[36px] items-center gap-1.5 rounded-full border border-vg-border bg-vg-surface px-3.5 text-[12px] font-medium text-vg-text-secondary hover:border-vg-teal/60 hover:text-vg-text-primary transition-colors cursor-pointer whitespace-nowrap"
                >
                  {categoriesExpanded ? (
                    <>
                      <span>Show fewer categories</span>
                      <ChevronUp className="size-3.5" />
                    </>
                  ) : (
                    <>
                      <span>+{hiddenCategoryCount} more categories</span>
                      <ChevronDown className="size-3.5" />
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Feed Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-vg-border-header pb-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold tracking-[1.1px] text-vg-teal uppercase">
                  {isFiltered ? 'FILTERED RESULTS' : 'FROM THE JOURNAL'}
                </p>
                <h2 className="text-[24px] sm:text-[28px] font-bold leading-tight text-vg-text-primary">
                  {activeCategoryLabel
                    ? activeCategoryLabel
                    : normalizedQuery
                      ? `Search: "${searchQuery.trim()}"`
                      : 'Ideas worth keeping close.'}
                </h2>
              </div>

              <div className="flex items-center gap-3 text-[12px] text-vg-text-secondary shrink-0">
                <span>
                  Showing{' '}
                  <strong className="text-vg-text-primary font-semibold">
                    {displayedArticles.length}
                  </strong>
                  {displayedArticles.length < visibleArticles.length
                    ? ` of ${visibleArticles.length}`
                    : ''}{' '}
                  {visibleArticles.length === 1 ? 'article' : 'articles'}
                </span>
                {isFiltered && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-vg-teal font-semibold hover:underline cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {/* 3-Column Article Grid + Show More */}
            {displayedArticles.length > 0 ? (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {displayedArticles.map((article) => (
                    <Link
                      key={article.fileName || article.slug}
                      to={`/blog/${article.slug}`}
                      className="group flex flex-col justify-between gap-4 rounded-[16px] border border-vg-border bg-vg-surface p-5 hover:border-vg-teal/60 hover:bg-vg-raised/40 transition-all"
                    >
                      <div className="flex flex-col gap-3">
                        <BlogCoverArt
                          topicId={article.topicId}
                          iconKey={article.iconKey}
                          badge={article.badge}
                          coverImage={article.coverImage}
                          title={article.title}
                          size="card"
                        />

                        <div className="flex flex-wrap items-center gap-2 pt-1 text-[12px] text-vg-text-muted">
                          <span>{formatBlogDate(article.publishedAt)}</span>
                          <span>·</span>
                          <span>{article.readTime}</span>
                        </div>

                        <h3 className="text-[18px] font-semibold leading-snug text-vg-text-primary group-hover:text-vg-teal transition-colors">
                          {article.title}
                        </h3>

                        <p className="text-[14px] leading-[1.55] text-vg-text-secondary">
                          {article.summary}
                        </p>
                      </div>

                      <span className="pt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-vg-teal">
                        <span>Read article</span>
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>

                {remainingCount > 0 && (
                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={handleShowMore}
                      className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[12px] border border-[#244954] bg-vg-teal-soft px-6 text-[13px] font-semibold text-vg-teal hover:border-vg-teal hover:bg-vg-teal hover:text-vg-canvas transition-colors cursor-pointer"
                    >
                      <span>Show {nextBatchCount} more articles</span>
                      <span className="text-[12px] opacity-80">
                        ({remainingCount} remaining)
                      </span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-[16px] border border-vg-border bg-vg-surface p-8 text-center space-y-3">
                <p className="text-[16px] font-semibold text-vg-text-primary">
                  No articles match your current filter
                </p>
                <p className="text-[14px] text-vg-text-secondary max-w-[420px] mx-auto">
                  Try clearing your search query or switching back to all categories to browse the full journal.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex h-[40px] items-center justify-center rounded-[10px] bg-vg-teal px-4 text-[13px] font-semibold text-vg-canvas hover:brightness-110 transition-all cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Closing Conversion Banner */}
        <section className="w-full bg-vg-canvas-alt py-10 lg:py-11 border-t border-vg-border-header">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-[78px]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-[20px] border border-[#284650] bg-[#121e27] px-6 sm:px-[30px] py-7 md:py-8 text-center md:text-left">
              <div className="space-y-2 max-w-[740px]">
                <h2 className="text-[24px] sm:text-[26px] lg:text-[28px] font-bold leading-tight text-vg-text-primary">
                  Build a better password routine.
                </h2>
                <p className="text-[14px] text-vg-text-secondary">
                  Put VaultGuard&apos;s encrypted vault, generator, and autofill tools to work across your devices.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <Link
                  to="/#security"
                  className="inline-flex h-[46px] items-center justify-center rounded-[12px] border border-vg-border bg-vg-surface px-5 text-[14px] font-semibold text-vg-text-primary hover:bg-vg-raised transition-colors whitespace-nowrap"
                >
                  Explore security
                </Link>
                <Link
                  to={isLoggedIn ? '/dashboard' : '/register'}
                  className="inline-flex h-[46px] min-w-[150px] items-center justify-center rounded-[12px] bg-vg-teal px-5 text-[14px] font-semibold text-vg-canvas hover:brightness-110 transition-all whitespace-nowrap"
                >
                  {isLoggedIn ? 'Open Dashboard' : 'Get started'}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter variant="blog" />
    </div>
  );
}
