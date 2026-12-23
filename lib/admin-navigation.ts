export function isAdminLinkActive(pathname: string, href: string) {
  return (
    pathname === href ||
    (href !== '/admin' &&
      href !== '/admin/settings' &&
      href !== '/' &&
      pathname.startsWith(`${href}/`))
  )
}
