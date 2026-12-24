import {
  siD3, siDocker, siElevenlabs, siFastapi, siFlask, siGithub, siGradio, siHuggingface, siJinja, siJupyter,
  siEspressif, siLangchain, siLanggraph, siMeta, siMongodb, siNextdotjs, siNumpy, siOllama, siPydantic, siPyg,
  siPytest, siPython, siPytorch, siQwen, siReact, siScikitlearn, siSqlite, siStreamlit, siTailwindcss, siTypescript,
  siWebrtc, siWireshark, type SimpleIcon,
} from "simple-icons";
import type { Badge } from "@/data/details";

const LOGOS: Record<string, SimpleIcon> = Object.fromEntries(
  [
    siD3, siDocker, siElevenlabs, siEspressif, siFastapi, siFlask, siGradio, siHuggingface, siJinja, siJupyter,
    siLangchain, siLanggraph, siMeta, siMongodb, siNextdotjs, siNumpy, siOllama, siPydantic, siPyg, siPytest,
    siPython, siPytorch, siQwen, siReact, siScikitlearn, siSqlite, siStreamlit, siTailwindcss, siTypescript,
    siWebrtc, siWireshark,
  ].map((i) => [i.slug, i]),
);

/** Brand colours darkened slightly where white text would be hard to read. */
const SHADES: Record<string, string> = {
  fastapi: "#00796d",
  docker: "#1d6fc4",
  streamlit: "#d63333",
  pytorch: "#d23c1c",
  mongodb: "#2f7d32",
};

/** Relative luminance, to pick black or white text for a brand colour. */
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function Logo({ icon }: { icon: SimpleIcon }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}
export const GithubLogo = () => <Logo icon={siGithub} />;

export default function Badges({ items }: { items: Badge[] }) {
  return (
    <ul className="badges" aria-label="Technology and status">
      {items.map((b) => {
        const logo = b.icon ? LOGOS[b.icon] : undefined;
        const bg = b.color ?? SHADES[b.icon ?? ""] ?? `#${logo?.hex ?? "3b4148"}`;
        const dark = luminance(bg) > 0.2;
        return (
          <li key={b.label + (b.value ?? "")} data-dark={dark || undefined} style={{ background: bg }}>
            <span>
              {logo && <Logo icon={logo} />}
              {b.label}
            </span>
            {b.value && <b>{b.value}</b>}
          </li>
        );
      })}
    </ul>
  );
}
