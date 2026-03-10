import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  })
}

export function calcReadTime(body: unknown[]): number {
  if (!body) return 1
  const text = body
    .filter((b: unknown) => (b as { _type?: string })?._type === 'block')
    .flatMap((b: unknown) => ((b as { children?: { text?: string }[] })?.children || []).map(c => c.text || ''))
    .join(' ')
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 200))
}
