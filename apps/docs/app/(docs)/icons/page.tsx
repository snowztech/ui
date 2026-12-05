import * as UI from "@snowztech/ui";
import type { ComponentType } from "react";
import { Code } from "../../../components/code";

type IconComp = ComponentType<{ size?: number }>;
const iconNames: string[] = Object.keys(UI).filter((k) => k.endsWith("Icon") && k !== "Icon");
const icons = UI as unknown as Record<string, IconComp>;
const logoNames: string[] = Object.keys(UI).filter((k) => k.endsWith("Logo"));
const logos = UI as unknown as Record<string, ComponentType<{ size?: number; mono?: boolean }>>;

export default function Icons() {
  return (
    <>
      <h1>icons</h1>
      <p className="lede">{iconNames.length} line icons and {logoNames.length} brand logos. 1.5 stroke. 24px viewBox.</p>

      <Code lang="tsx">{`import { GithubIcon } from "@snowztech/ui";

<GithubIcon size={16} />`}</Code>

      <h2>All icons</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 1, background: "var(--sn-border)", border: "1px solid var(--sn-border)" }}>
        {iconNames.map((name) => {
          const Comp = icons[name];
          return (
            <div key={name} style={{ background: "var(--sn-bg)", padding: 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <Comp size={20} />
              <span style={{ color: "var(--sn-fg-muted)", fontSize: "var(--sn-text-2xs)" }}>{name}</span>
            </div>
          );
        })}
      </div>

      <h2>Logos</h2>
      <p>Brand marks for the services people connect: alert channels, sign-in, integrations. They use the brand's colors; pass <code>mono</code> to follow the text color instead.</p>
      <Code lang="tsx">{`import { SlackLogo } from "@snowztech/ui";

<SlackLogo size={20} />
<SlackLogo size={20} mono />`}</Code>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 1, background: "var(--sn-border)", border: "1px solid var(--sn-border)" }}>
        {logoNames.map((name) => {
          const Comp = logos[name];
          return (
            <div key={name} style={{ background: "var(--sn-bg)", padding: 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <span style={{ display: "flex", gap: 12 }}><Comp size={24} /><Comp size={24} mono /></span>
              <span style={{ color: "var(--sn-fg-muted)", fontSize: "var(--sn-text-2xs)" }}>{name}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
