import { BRAND } from "../../lib/brandConfig";

const VARIANT_CLASS = {
  sidebar: "h-24 w-auto max-w-[14rem] object-contain object-left",
  login: "h-24 w-auto max-w-xs object-contain",
  splash: "h-36 w-auto max-w-sm object-contain",
  header: "h-10 w-auto max-w-[12rem] object-contain",
};

// The stacked logo is unreadable at header height, so the header shows only the emblem.
const MARK_VARIANTS = new Set(["header"]);

function logoSource(variant, darkBackground) {
  const useMark = MARK_VARIANTS.has(variant);
  const light = useMark ? BRAND.logoMarkUrl || BRAND.logoUrl : BRAND.logoUrl;
  const dark = useMark ? BRAND.logoMarkDarkUrl || BRAND.logoDarkUrl : BRAND.logoDarkUrl;
  if (darkBackground) {
    return dark ? { src: dark, invert: false } : { src: light, invert: Boolean(light) };
  }
  return { src: light || dark, invert: false };
}

/**
 * Brand logo. On dark surfaces (`darkBackground`) uses the light-ink asset, or inverts the
 * default asset if none exists. Without any logo asset, renders the name as text.
 */
export default function BrandLogo({
  variant = "sidebar",
  className = "",
  darkBackground = false,
  testId,
}) {
  const { src, invert } = logoSource(variant, darkBackground);

  if (!src) {
    return (
      <span
        className={`font-serif font-bold tracking-wider ${darkBackground ? "text-white" : ""} ${className}`.trim()}
        data-testid={testId}
      >
        {BRAND.name}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={BRAND.logoAlt}
      className={`${VARIANT_CLASS[variant] || VARIANT_CLASS.sidebar} ${invert ? "brightness-0 invert" : ""} ${className}`.trim()}
      data-testid={testId}
    />
  );
}
