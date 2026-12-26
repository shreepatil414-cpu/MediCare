import { roleColors } from './roles';
const light = {
  primary: { main: '#0B6E69', light: '#3D918C', dark: '#074F4B', contrastText: '#FFFFFF' },
  secondary: { main: '#3D4E8A', light: '#6674AD', dark: '#2A3663', contrastText: '#FFFFFF' },
  error: { main: '#B3323B' },
  warning: { main: '#8F5B00' },
  info: { main: '#2457A6' },
  success: { main: '#2E6B35' },
  background: { default: '#F3F7F7', paper: '#FFFFFF' },
  text: { primary: '#14262B', secondary: '#4D6368' },
  divider: '#D8E3E3',
  tone: {
    blue: { fg: '#1D4A91', bg: '#E5EEFB' },
    violet: { fg: '#59398F', bg: '#EFE9F9' },
    amber: { fg: '#7A4D00', bg: '#FFF0D1' },
    teal: { fg: '#075C57', bg: '#DCF1EF' },
    green: { fg: '#24582A', bg: '#E3F2E4' },
    red: { fg: '#95262F', bg: '#FCE7E8' },
    grey: { fg: '#45555A', bg: '#E9EEEF' },
  },
};

const dark = {
  primary: { main: '#62C7BE', light: '#92DBD4', dark: '#3A9F97', contrastText: '#062B29' },
  secondary: { main: '#A9B6EE', light: '#C9D1F6', dark: '#7F8FD0', contrastText: '#141B3B' },
  error: { main: '#F2949B' },
  warning: { main: '#EDBB62' },
  info: { main: '#8FB8F5' },
  success: { main: '#8DCB93' },
  background: { default: '#0E191C', paper: '#152428' },
  text: { primary: '#E4EFEF', secondary: '#9FB5B8' },
  divider: '#2A3E43',
  tone: {
    blue: { fg: '#ADCBFA', bg: '#1B2F4F' },
    violet: { fg: '#D0BCF5', bg: '#322750' },
    amber: { fg: '#F5CD82', bg: '#41300F' },
    teal: { fg: '#92DBD4', bg: '#103B38' },
    green: { fg: '#ACDDB0', bg: '#1C3A21' },
    red: { fg: '#F8B4B9', bg: '#4A2126' },
    grey: { fg: '#BDCDCF', bg: '#27373B' },
  },
};



export const colorSchemes = {
  light: { palette: { ...light, role: roleColors.light } },
  dark: { palette: { ...dark, role: roleColors.dark } },
};