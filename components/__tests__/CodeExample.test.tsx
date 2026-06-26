import React from 'react';
import { describe, it, expect } from 'vitest';
import { parseMarkdown } from '../CodeExample';

describe('parseMarkdown', () => {
  it('should parse headers correctly', () => {
    const md = '# Header 1\n## Header 2\n### Header 3';
    const elements = parseMarkdown(md);

    expect(elements).toHaveLength(3);

    // Header 1
    let element = elements[0] as React.ReactElement<{ className?: string; children?: React.ReactNode }>;
    expect(element.props.className).toBe('font-bold');
    expect(element.props.children).toBe('# Header 1');

    // Header 2
    element = elements[1] as React.ReactElement<{ className?: string; children?: React.ReactNode }>;
    expect(element.props.className).toBe('font-bold');
    expect(element.props.children).toBe('## Header 2');

    // Header 3
    element = elements[2] as React.ReactElement<{ className?: string; children?: React.ReactNode }>;
    expect(element.props.className).toBe('font-bold');
    expect(element.props.children).toBe('### Header 3');
  });

  it('should parse empty lines correctly', () => {
    const md = 'Line 1\n\nLine 2';
    const elements = parseMarkdown(md);

    expect(elements).toHaveLength(3);

    // Empty line
    const element = elements[1] as React.ReactElement<{ children?: React.ReactNode }>;
    expect(element.props.children).toBe('\u00A0'); // &nbsp; is parsed as \u00A0
  });

  it('should parse regular lines and list items without inline code', () => {
    const md = '- List item 1\nRegular line 1';
    const elements = parseMarkdown(md);

    expect(elements).toHaveLength(2);

    // List item
    let element = elements[0] as React.ReactElement<{ children?: React.ReactNode }>;
    expect(element.props.children).toEqual(['- List item 1']);

    // Regular line
    element = elements[1] as React.ReactElement<{ children?: React.ReactNode }>;
    expect(element.props.children).toEqual(['Regular line 1']);
  });

  it('should parse inline code correctly', () => {
    const md = 'Here is `inline code` inside text\n- List with `code` item';
    const elements = parseMarkdown(md);

    expect(elements).toHaveLength(2);

    // Regular line with code
    let element = elements[0] as React.ReactElement<{ children?: React.ReactNode }>;
    let children = element.props.children as any[];
    expect(children).toHaveLength(3);
    expect(children[0]).toBe('Here is ');

    let codeSpan = children[1] as React.ReactElement<{ className?: string; children?: React.ReactNode }>;
    expect(codeSpan.type).toBe('span');
    expect(codeSpan.props.className).toContain('bg-gray-200');
    expect(codeSpan.props.children).toBe('`inline code`');

    expect(children[2]).toBe(' inside text');

    // List item with code
    element = elements[1] as React.ReactElement<{ children?: React.ReactNode }>;
    children = element.props.children as any[];
    expect(children).toHaveLength(3);
    expect(children[0]).toBe('- List with ');

    codeSpan = children[1] as React.ReactElement<{ className?: string; children?: React.ReactNode }>;
    expect(codeSpan.type).toBe('span');
    expect(codeSpan.props.className).toContain('bg-gray-200');
    expect(codeSpan.props.children).toBe('`code`');

    expect(children[2]).toBe(' item');
  });
});
