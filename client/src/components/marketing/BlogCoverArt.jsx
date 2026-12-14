import { marketingAssets } from '../../Assets/marketing';

const TOPIC_THEMES = {
  'security-guides': {
    containerBg: 'bg-[#0f1923] border-[#284553]',
    glowStyle:
      'radial-gradient(circle at 50% 45%, rgba(26, 213, 230, 0.16), transparent 65%)',
    patternStyle: (isFeatured) => ({
      backgroundImage:
        'linear-gradient(to right, rgba(39,67,78,0.42) 1px, transparent 1px), linear-gradient(to bottom, rgba(39,67,78,0.42) 1px, transparent 1px)',
      backgroundSize: isFeatured ? '84px 84px' : '54px 36px',
    }),
    badgeClass: 'border-[#2a4d59] bg-[#142530] text-vg-teal',
    accentRingClass: 'border-[#255462]/60',
    motif: 'orbits',
  },
  'product-updates': {
    containerBg: 'bg-[#111927] border-[#2b4263]',
    glowStyle:
      'radial-gradient(circle at 65% 35%, rgba(95, 168, 255, 0.2), transparent 62%)',
    patternStyle: () => ({
      backgroundImage:
        'repeating-linear-gradient(135deg, rgba(95, 168, 255, 0.08) 0px, rgba(95, 168, 255, 0.08) 1px, transparent 1px, transparent 22px)',
    }),
    badgeClass: 'border-[#2e4c73] bg-[#162235] text-[#7ec0ff]',
    accentRingClass: 'border-[#385d8c]/65',
    motif: 'pulse',
  },
  'open-source': {
    containerBg: 'bg-[#0e1b1f] border-[#264b48]',
    glowStyle:
      'radial-gradient(circle at 35% 50%, rgba(45, 212, 191, 0.16), transparent 62%)',
    patternStyle: () => ({
      backgroundImage:
        'radial-gradient(rgba(45, 212, 191, 0.24) 1px, transparent 1px)',
      backgroundSize: '18px 18px',
    }),
    badgeClass: 'border-[#26534e] bg-[#122627] text-[#4be2cf]',
    accentRingClass: 'border-[#2d665f]/65',
    motif: 'brackets',
  },
};

const FALLBACK_THEMES = [
  TOPIC_THEMES['security-guides'],
  TOPIC_THEMES['product-updates'],
  TOPIC_THEMES['open-source'],
  {
    containerBg: 'bg-[#151726] border-[#363d61]',
    glowStyle:
      'radial-gradient(circle at 50% 45%, rgba(141, 132, 248, 0.18), transparent 65%)',
    patternStyle: () => ({
      backgroundImage:
        'radial-gradient(rgba(141, 132, 248, 0.22) 1px, transparent 1px)',
      backgroundSize: '20px 20px',
    }),
    badgeClass: 'border-[#3e4670] bg-[#1b1f35] text-[#a7a0ff]',
    accentRingClass: 'border-[#4b5588]/65',
    motif: 'pulse',
  },
];

function resolveTopicTheme(topicId) {
  if (TOPIC_THEMES[topicId]) return TOPIC_THEMES[topicId];
  let hash = 0;
  for (let i = 0; i < topicId.length; i += 1) {
    hash = (hash * 31 + topicId.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_THEMES[hash % FALLBACK_THEMES.length];
}

export default function BlogCoverArt({
  topicId = 'security-guides',
  iconKey = 'iconKeyCover',
  badge = 'SECURITY GUIDES',
  coverImage = '',
  title = '',
  size = 'card',
}) {
  const iconSrc = marketingAssets[iconKey] || marketingAssets.iconKeyCover;
  const isFeatured = size === 'featured';
  const theme = resolveTopicTheme(topicId);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[14px] border ${theme.containerBg} ${
        isFeatured ? 'h-[220px] sm:h-[270px] lg:h-[310px]' : 'h-[156px]'
      }`}
    >
      {coverImage ? (
        <>
          <img
            src={coverImage}
            alt={title}
            loading={isFeatured ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0f14]/80 via-[#0b0f14]/20 to-transparent"
          />
        </>
      ) : (
        <>
          {/* Topic ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: theme.glowStyle }}
          />

          {/* Topic pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={theme.patternStyle(isFeatured)}
          />

          {/* Centered topic motif + icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex size-[132px] items-center justify-center transition-transform duration-300 group-hover:scale-105">
              {theme.motif === 'orbits' && (
                <>
                  <img
                    src={marketingAssets.coverOrbitOuter}
                    alt=""
                    width={132}
                    height={132}
                    className="pointer-events-none absolute block size-[132px]"
                  />
                  <img
                    src={marketingAssets.coverOrbitInner}
                    alt=""
                    width={94}
                    height={94}
                    className="pointer-events-none absolute block size-[94px]"
                  />
                </>
              )}

              {theme.motif === 'pulse' && (
                <>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute size-[124px] rounded-[28px] border ${theme.accentRingClass} rotate-12`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute size-[88px] rounded-[20px] border ${theme.accentRingClass} bg-[#152236]/70`}
                  />
                </>
              )}

              {theme.motif === 'brackets' && (
                <>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute size-[116px] rounded-full border border-dashed ${theme.accentRingClass}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute size-[84px] rounded-[16px] border ${theme.accentRingClass} bg-[#112426]/80`}
                  />
                </>
              )}

              <img
                src={iconSrc}
                alt=""
                width={46}
                height={46}
                className="relative z-10 block size-[46px]"
              />
            </div>
          </div>
        </>
      )}

      {/* Category label pill */}
      <div
        className={`absolute bottom-3.5 left-4 z-10 inline-flex h-[26px] items-center rounded-full border px-3 ${theme.badgeClass}`}
      >
        <span className="text-[11px] font-semibold tracking-[0.7px] uppercase whitespace-nowrap">
          {badge}
        </span>
      </div>
    </div>
  );
}
