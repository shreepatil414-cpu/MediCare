import { createTheme } from '@mui/material/styles';
import { colorSchemes } from './palette';
import { typography } from './typography';
import { components } from './components';

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes,
  typography,
  shape: { borderRadius: 8 },
  spacing: 8,
  components,
});

export default theme;