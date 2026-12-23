import test from 'node:test'
import assert from 'node:assert/strict'
import { publicSkillGroups } from '../lib/public-skills.ts'

test('public skills are grouped by category, sorted alphabetically, with uncategorized skills last', () => {
  const items = [
    { id: '1', kind: 'skills', data: { name: 'Python', category: 'Languages' } },
    { id: '2', kind: 'skills', data: { name: 'Git', category: '' } },
    { id: '3', kind: 'skills', data: { name: 'React', category: ' Frameworks ' } },
    { id: '4', kind: 'skills', data: { name: 'Java', category: 'languages' } },
    { id: '5', kind: 'projects', data: { title: 'Website' } }
  ]
  assert.deepEqual(publicSkillGroups(items), [
    { category: 'Frameworks', names: ['React'] },
    { category: 'Languages', names: ['Python', 'Java'] },
    { category: 'Other', names: ['Git'] }
  ])
  assert.deepEqual(publicSkillGroups([]), [])
})
