import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { CompareChart } from './Charts'
import { YearChart } from './YearChart'

test('a venue without dated papers is identified instead of plotting zeroes', () => {
  const data = [{ venue: 'VLDB', year: 2020, count: 3 }]
  const html = renderToStaticMarkup(<CompareChart data={data} names={['VLDB', 'Other venue']} />)
  expect(html).toContain('Other venue has no dated papers')
  expect(html).toContain('Check the venue name or choose another venue.')
})

test('a missing year history for the open venue is independent of the comparison choice', () => {
  const data = [{ venue: 'VLDB', year: 2020, count: 3 }]
  const html = renderToStaticMarkup(<CompareChart data={data} names={['Open venue', 'VLDB']} />)
  expect(html).toContain('Open venue has no dated papers')
  expect(html).not.toContain('choose another venue')
})

test('the chart switch names its next action without announcing a pressed state', () => {
  const modes = [{ id: 'count', label: 'Count', series: [{ key: 'count', label: 'Papers' }] }]
  const html = renderToStaticMarkup(<YearChart data={[{ year: 2020, count: 3 }]} modes={modes} caption="Papers" />)
  expect(html).toContain('Show table')
  expect(html).not.toMatch(/<button[^>]*aria-pressed[^>]*>Show table/)
})
