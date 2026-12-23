import test from 'node:test'
import assert from 'node:assert/strict'
import { isAdminLinkActive } from '../lib/admin-navigation.ts'

test('admin navigation highlights content editors and distinguishes settings from photo', () => {
  assert.equal(isAdminLinkActive('/admin', '/admin'), true)
  assert.equal(isAdminLinkActive('/admin/projects/new', '/admin'), false)
  assert.equal(isAdminLinkActive('/admin/projects/new', '/admin/projects'), true)
  assert.equal(isAdminLinkActive('/admin/projects-archive', '/admin/projects'), false)
  assert.equal(isAdminLinkActive('/admin/settings/profile', '/admin/settings'), false)
  assert.equal(isAdminLinkActive('/admin/settings/profile', '/admin/settings/profile'), true)
  assert.equal(isAdminLinkActive('/admin/cv', '/'), false)
})
