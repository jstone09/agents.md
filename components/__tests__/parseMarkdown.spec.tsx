import React from "react";
import { describe, it, expect } from "vitest";
import { parseMarkdown, renderLineWithInlineCode } from "../CodeExample";

describe("parseMarkdown", () => {
  it("should parse headers", () => {
    const md = "# Header 1\n## Header 2\n### Header 3";
    const elements = parseMarkdown(md);

    expect(elements).toHaveLength(3);

    // Header 1
    const h1 = elements[0] as React.ReactElement;
    expect(h1.type).toBe("div");
    expect(h1.props.className).toBe("font-bold");
    expect(h1.props.children).toBe("# Header 1");

    // Header 2
    const h2 = elements[1] as React.ReactElement;
    expect(h2.props.className).toBe("font-bold");
    expect(h2.props.children).toBe("## Header 2");

    // Header 3
    const h3 = elements[2] as React.ReactElement;
    expect(h3.props.className).toBe("font-bold");
    expect(h3.props.children).toBe("### Header 3");
  });

  it("should parse list items", () => {
    const md = "- Item 1\n- Item 2";
    const elements = parseMarkdown(md);

    expect(elements).toHaveLength(2);

    const item1 = elements[0] as React.ReactElement;
    expect(item1.type).toBe("div");
    expect(item1.props.children).toBeDefined();

    const item2 = elements[1] as React.ReactElement;
    expect(item2.type).toBe("div");
    expect(item2.props.children).toBeDefined();
  });

  it("should handle empty lines", () => {
    const md = "Line 1\n\nLine 2";
    const elements = parseMarkdown(md);

    expect(elements).toHaveLength(3);

    const emptyLine = elements[1] as React.ReactElement;
    expect(emptyLine.type).toBe("div");
    expect(emptyLine.props.children).toBe("\u00a0"); // &nbsp;
  });

  it("should parse regular lines", () => {
    const md = "This is a regular line\nAnd another one";
    const elements = parseMarkdown(md);

    expect(elements).toHaveLength(2);

    const line1 = elements[0] as React.ReactElement;
    expect(line1.type).toBe("div");
    expect(line1.props.children).toBeDefined();

    const line2 = elements[1] as React.ReactElement;
    expect(line2.type).toBe("div");
    expect(line2.props.children).toBeDefined();
  });
});

describe("renderLineWithInlineCode", () => {
  it("should render line without inline code", () => {
    const line = "This is just text";
    const nodes = renderLineWithInlineCode(line) as React.ReactNode[];

    expect(nodes).toHaveLength(1);
    expect(nodes[0]).toBe("This is just text");
  });

  it("should render line with inline code", () => {
    const line = "Text with `inline code` here";
    const nodes = renderLineWithInlineCode(line) as React.ReactNode[];

    expect(nodes).toHaveLength(3);
    expect(nodes[0]).toBe("Text with ");

    const codeNode = nodes[1] as React.ReactElement;
    expect(codeNode.type).toBe("span");
    expect(codeNode.props.className).toBe("bg-gray-200 dark:bg-gray-800 px-1 rounded");
    expect(codeNode.props.children).toBe("`inline code`");

    expect(nodes[2]).toBe(" here");
  });

  it("should render line starting with inline code", () => {
    const line = "`code first` then text";
    const nodes = renderLineWithInlineCode(line) as React.ReactNode[];

    // split results in empty string at beginning
    expect(nodes).toHaveLength(3);
    expect(nodes[0]).toBe("");

    const codeNode = nodes[1] as React.ReactElement;
    expect(codeNode.type).toBe("span");
    expect(codeNode.props.children).toBe("`code first`");

    expect(nodes[2]).toBe(" then text");
  });
});
