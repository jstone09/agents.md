import { expect, test } from 'vitest'
import React from 'react'
import { render } from '@testing-library/react'
import UserIcon from '../UserIcon'

test('Renders UserIcon correctly', () => {
  const { container } = render(<UserIcon />)
  const svg = container.querySelector('svg')
  expect(svg).not.toBeNull()
  expect(svg?.getAttribute('aria-hidden')).toBe('true')
})

test('Applies default className', () => {
  const { container } = render(<UserIcon />)
  const svg = container.querySelector('svg')
  expect(svg?.getAttribute('class')).toContain('w-6 h-6 flex-shrink-0')
})

test('Applies custom className', () => {
  const customClass = 'w-10 h-10 text-red-500'
  const { container } = render(<UserIcon className={customClass} />)
  const svg = container.querySelector('svg')
  expect(svg?.getAttribute('class')).toBe(customClass)
})
