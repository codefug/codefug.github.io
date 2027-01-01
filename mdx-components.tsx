import type { MDXComponents } from "mdx/types";
import { createElement, type ReactNode } from "react";
import Callout from "./components/mdx/callout";
import CodeOverlay from "./components/mdx/code-overlay";
import CustomLink from "./components/mdx/custom-link";
import ImageOverlay from "./components/mdx/image-overlay";
import Mermaid from "./components/mdx/mermaid-lazy";
import processCallout from "./lib/callout";

/** ```mermaid 코드 블록이면 다이어그램 원문을, 아니면 null을 돌려준다. */
function getMermaidCode(preChildren: ReactNode): string | null {
  if (!preChildren || typeof preChildren !== "object") return null;
  if (!("props" in preChildren) || !preChildren.props) return null;

  const codeProps = preChildren.props as {
    className?: string;
    children?: ReactNode;
  };
  if (
    typeof codeProps.className !== "string" ||
    !codeProps.className.includes("language-mermaid")
  ) {
    return null;
  }

  if (typeof codeProps.children === "string") return codeProps.children;
  if (Array.isArray(codeProps.children)) return codeProps.children.join("");
  return String(codeProps.children || "");
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    blockquote: (props) => {
      const { children } = props;
      const { type, title, content } = processCallout(children);
      if (type === null) return createElement("blockquote", props);
      return <Callout type={type} title={title} content={content} />;
    },
    pre: (props) => {
      const mermaidCode = getMermaidCode(props.children);
      if (mermaidCode !== null) return <Mermaid>{mermaidCode}</Mermaid>;
      return <CodeOverlay {...props} />;
    },
    table: (props) => (
      <div className="my-6 w-full overflow-x-auto">
        <table {...props} />
      </div>
    ),
    th: (props) => <th className="whitespace-nowrap" {...props} />,
    td: (props) => (
      <td className="break-keep first:whitespace-nowrap" {...props} />
    ),
    a: CustomLink,
    img: (props) => <ImageOverlay {...props} />,
    ...components,
  };
}
