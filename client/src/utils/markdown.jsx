import { Link } from 'react-router';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeHighlight from 'rehype-highlight';

const MARKDOWN_COMPONENTS = {
  h2: ({ id, children, ...props }) => (
    <h2
      id={id}
      {...props}
      className="group scroll-mt-24 pt-4 text-[22px] sm:text-[26px] font-bold leading-tight text-vg-text-primary flex items-center gap-2"
    >
      <span>{children}</span>
      {id && (
        <a
          href={`#${id}`}
          aria-label="Link to section"
          className="opacity-0 group-hover:opacity-100 focus:opacity-100 text-vg-teal text-[18px] font-normal transition-opacity"
        >
          #
        </a>
      )}
    </h2>
  ),
  h3: ({ id, children, ...props }) => (
    <h3
      id={id}
      {...props}
      className="group scroll-mt-24 pt-2 text-[18px] sm:text-[20px] font-semibold leading-snug text-vg-text-primary flex items-center gap-2"
    >
      <span>{children}</span>
      {id && (
        <a
          href={`#${id}`}
          aria-label="Link to section"
          className="opacity-0 group-hover:opacity-100 focus:opacity-100 text-vg-teal text-[16px] font-normal transition-opacity"
        >
          #
        </a>
      )}
    </h3>
  ),
  h4: ({ id, children, ...props }) => (
    <h4
      id={id}
      {...props}
      className="scroll-mt-24 pt-1 text-[16px] font-semibold text-vg-text-primary"
    >
      {children}
    </h4>
  ),
  p: ({ children }) => <p className="leading-[1.75]">{children}</p>,
  strong: ({ children }) => (
    <strong className="font-semibold text-vg-text-primary">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-vg-text-primary/90">{children}</em>,
  del: ({ children }) => <del className="line-through text-vg-text-muted">{children}</del>,
  a: ({ href = '', children }) => {
    if (href.startsWith('/')) {
      return (
        <Link to={href} className="text-vg-teal font-medium hover:underline">
          {children}
        </Link>
      );
    }
    if (href.startsWith('#')) {
      return (
        <a href={href} className="text-vg-teal font-medium hover:underline">
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-vg-teal font-medium hover:underline"
      >
        {children}
      </a>
    );
  },
  img: ({ src = '', alt = '', title }) => {
    if (!src) return null;
    return (
      <span className="my-6 block overflow-hidden rounded-[14px] border border-vg-border bg-vg-canvas">
        <img
          src={src}
          alt={alt}
          title={title}
          loading="lazy"
          className="block w-full h-auto max-h-[520px] object-cover"
        />
        {(title || alt) && (
          <span className="block border-t border-vg-border px-4 py-2 text-[12px] text-vg-text-muted">
            {title || alt}
          </span>
        )}
      </span>
    );
  },
  blockquote: ({ children }) => (
    <blockquote className="rounded-r-[12px] border-l-2 border-vg-teal bg-vg-canvas/50 px-4 py-3 text-vg-text-primary/90 italic [&>p]:my-0">
      {children}
    </blockquote>
  ),
  ul: ({ children, className = '' }) => (
    <ul
      className={`space-y-2 ${
        className.includes('contains-task-list') ? 'list-none pl-1' : 'list-disc pl-6'
      }`}
    >
      {children}
    </ul>
  ),
  ol: ({ children }) => <ol className="list-decimal pl-6 space-y-2">{children}</ol>,
  li: ({ children, className = '' }) => (
    <li className={className.includes('task-list-item') ? 'flex items-start gap-2.5' : ''}>
      {children}
    </li>
  ),
  input: ({ type, checked, ...props }) => {
    if (type === 'checkbox') {
      return (
        <input
          type="checkbox"
          checked={Boolean(checked)}
          readOnly
          aria-label="Task status"
          className="mt-1.5 size-4 rounded border-vg-border bg-vg-canvas accent-vg-teal shrink-0"
        />
      );
    }
    return <input type={type} {...props} />;
  },
  pre: ({ children }) => (
    <pre className="my-5 overflow-x-auto rounded-[12px] border border-vg-border bg-vg-canvas p-4 text-[13px] leading-relaxed font-mono text-vg-text-primary [&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit [&>code]:font-mono">
      {children}
    </pre>
  ),
  code: ({ className = '', children }) => (
    <code
      className={`rounded-[5px] border border-vg-border bg-vg-canvas px-1.5 py-0.5 text-[13px] font-mono text-vg-teal ${className}`}
    >
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-[12px] border border-vg-border bg-vg-canvas">
      <table className="w-full border-collapse text-left text-[13px] sm:text-[14px]">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-vg-border bg-vg-raised/70 text-[12px] font-semibold uppercase tracking-[0.6px] text-vg-text-primary">
      {children}
    </thead>
  ),
  tbody: ({ children }) => <tbody className="divide-y divide-vg-border/70">{children}</tbody>,
  tr: ({ children }) => <tr>{children}</tr>,
  th: ({ children }) => <th className="px-4 py-3 font-semibold">{children}</th>,
  td: ({ children }) => <td className="px-4 py-3 text-vg-text-secondary">{children}</td>,
  hr: () => <hr className="my-8 border-vg-border-header" />,
};

export function MarkdownContent({ content }) {
  return (
    <div className="space-y-5 text-[15px] sm:text-[16px] leading-[1.75] text-vg-text-secondary">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, [rehypeHighlight, { ignoreMissing: true }]]}
        components={MARKDOWN_COMPONENTS}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
