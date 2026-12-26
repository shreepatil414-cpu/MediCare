export function roleThemeVariables(theme, role) {
  const colors = theme.vars.palette.role[role];

  return {
    '--mui-palette-primary-main': colors.main,
    '--mui-palette-primary-light': colors.light,
    '--mui-palette-primary-dark': colors.dark,
    '--mui-palette-primary-mainChannel': colors.mainChannel,
    '--mui-palette-primary-contrastText': colors.contrastText,
  };
}
