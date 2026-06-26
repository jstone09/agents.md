import { render, screen } from '@testing-library/react';
import { parseMarkdown } from '../CodeExample';

describe('parseMarkdown', () => {
  it('renders headers with font-bold class', () => {
    const md = '# Header 1\n## Header 2\n### Header 3';
    const nodes = parseMarkdown(md);
    const { container } = render(<>{nodes}</>);

    const headers = container.querySelectorAll('.font-bold');
    expect(headers).toHaveLength(3);
    expect(headers[0]).toHaveTextContent('# Header 1');
    expect(headers[1]).toHaveTextContent('## Header 2');
    expect(headers[2]).toHaveTextContent('### Header 3');
  });

  it('renders list items and processes inline code', () => {
    const md = '- List item with `code`';
    const nodes = parseMarkdown(md);
    const { container } = render(<>{nodes}</>);

    expect(container).toHaveTextContent('- List item with `code`');
    const codeSpan = container.querySelector('.bg-gray-200');
    expect(codeSpan).toBeInTheDocument();
    expect(codeSpan).toHaveTextContent('`code`');
  });

  it('renders empty lines as non-breaking space', () => {
    const md = '\n';
    const nodes = parseMarkdown(md);
    const { container } = render(<>{nodes}</>);

    // An empty line should render a div with &nbsp;
    // We split by \n so \n results in two empty strings in the array.
    expect(container.querySelectorAll('div')).toHaveLength(2);
    expect(container.textContent).toContain('\u00A0'); // &nbsp;
  });

  it('renders regular text and processes inline code', () => {
    const md = 'Regular text with `code`';
    const nodes = parseMarkdown(md);
    const { container } = render(<>{nodes}</>);

    expect(container).toHaveTextContent('Regular text with `code`');
    const codeSpan = container.querySelector('.bg-gray-200');
    expect(codeSpan).toBeInTheDocument();
    expect(codeSpan).toHaveTextContent('`code`');
  });

  it('handles multiple inline code segments', () => {
    const md = 'Text with `code1` and `code2`';
    const nodes = parseMarkdown(md);
    const { container } = render(<>{nodes}</>);

    const codeSpans = container.querySelectorAll('.bg-gray-200');
    expect(codeSpans).toHaveLength(2);
    expect(codeSpans[0]).toHaveTextContent('`code1`');
    expect(codeSpans[1]).toHaveTextContent('`code2`');
  });

  it('handles inline code at start and end of string', () => {
    const md = '`start` and `end`';
    const nodes = parseMarkdown(md);
    const { container } = render(<>{nodes}</>);

    const codeSpans = container.querySelectorAll('.bg-gray-200');
    expect(codeSpans).toHaveLength(2);
    expect(codeSpans[0]).toHaveTextContent('`start`');
    expect(codeSpans[1]).toHaveTextContent('`end`');
  });

  it('preserves non-code parts exactly', () => {
    const md = 'Regular text without code';
    const nodes = parseMarkdown(md);
    const { container } = render(<>{nodes}</>);

    const codeSpans = container.querySelectorAll('.bg-gray-200');
    expect(codeSpans).toHaveLength(0);
    expect(container).toHaveTextContent('Regular text without code');
  });
});
