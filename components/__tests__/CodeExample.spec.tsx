import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { parseMarkdown } from '../CodeExample';

describe('parseMarkdown', () => {
  it('handles empty string', () => {
    const { container } = render(<>{parseMarkdown('')}</>);
    expect(container.innerHTML).toContain('&nbsp;');
  });

  it('handles headers', () => {
    const { container } = render(
      <>{parseMarkdown('# Header 1\n## Header 2\n### Header 3')}</>
    );
    expect(container.innerHTML).toContain('<div class="font-bold"># Header 1</div>');
    expect(container.innerHTML).toContain('<div class="font-bold">## Header 2</div>');
    expect(container.innerHTML).toContain('<div class="font-bold">### Header 3</div>');
  });

  it('handles empty lines', () => {
    const { container } = render(<>{parseMarkdown('Line 1\n\nLine 2')}</>);
    expect(container.innerHTML).toContain('<div>Line 1</div>');
    expect(container.innerHTML).toContain('<div>&nbsp;</div>');
    expect(container.innerHTML).toContain('<div>Line 2</div>');
  });

  it('handles list items with inline code', () => {
    const { container } = render(<>{parseMarkdown('- Item `code` here')}</>);
    expect(container.innerHTML).toContain('<div>- Item <span class="bg-gray-200 dark:bg-gray-800 px-1 rounded">`code`</span> here</div>');
  });

  it('handles regular text with inline code', () => {
    const { container } = render(<>{parseMarkdown('This is `inline code` inside text')}</>);
    expect(container.innerHTML).toContain('<div>This is <span class="bg-gray-200 dark:bg-gray-800 px-1 rounded">`inline code`</span> inside text</div>');
  });
});
