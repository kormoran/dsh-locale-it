// Package identity shared by the development packages and the publishable
// dist copies. The plugin catalog derives the npm package name from the
// package.json of the listed monorepo directory, so both packages must keep
// their source manifest aligned with the published npm name and version.
export const CORE_PACKAGE = {
  name: 'dsh-locale-it',
  version: '1.2.0',
}

export const MNEMON_PACKAGE = {
  name: 'dsh-mnemon-locale-it',
  version: '0.2.0',
}
