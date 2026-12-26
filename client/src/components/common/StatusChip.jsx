import Chip from '@mui/material/Chip';

const STATUS_TONE = {
  BOOKED: 'blue',
  CHECKED_IN: 'violet',
  WAITING: 'amber',
  IN_CONSULTATION: 'teal',
  COMPLETED: 'green',
  CANCELLED: 'red',
  NO_SHOW: 'grey',
  SKIPPED: 'grey',
  PENDING: 'amber',
  PAID: 'green',
  FAILED: 'red',
  REFUNDED: 'violet',
  VOID: 'grey',
};

const toLabel = (status) =>
  status.charAt(0) + status.slice(1).toLowerCase().replaceAll('_', ' ');

export default function StatusChip({ status }) {
  const tone = STATUS_TONE[status] ?? 'grey';

  return (
    <Chip
      size="small"
      label={toLabel(status)}
      sx={(theme) => ({
        color: theme.vars.palette.tone[tone].fg,
        backgroundColor: theme.vars.palette.tone[tone].bg,
      })}
    />
  );
}