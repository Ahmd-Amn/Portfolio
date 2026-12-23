export function publicSkillGroups(items: { kind: string; data: Record<string, unknown> }[]) {
  const groups = new Map<string, { category: string; names: string[] }>()
  for (const item of items) {
    if (item.kind !== 'skills') continue
    const category = String(item.data.category || '').trim() || 'Other'
    const key = category.toLowerCase()
    const group = groups.get(key) || { category, names: [] }
    group.names.push(String(item.data.name || ''))
    groups.set(key, group)
  }
  return [...groups.values()].sort((a, b) => {
    const aOther = a.category.toLowerCase() === 'other'
    const bOther = b.category.toLowerCase() === 'other'
    return Number(aOther) - Number(bOther) || a.category.localeCompare(b.category)
  })
}
