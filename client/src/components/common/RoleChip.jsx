import Chip from '@mui/material/Chip';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import BusinessOutlined from '@mui/icons-material/BusinessOutlined';
import MedicalServicesOutlined from '@mui/icons-material/MedicalServicesOutlined';
import SupportAgentOutlined from '@mui/icons-material/SupportAgentOutlined';
import PersonOutlined from '@mui/icons-material/PersonOutlined';

const ROLES = {
  SUPER_ADMIN: { label: 'Super Admin', Icon: ShieldOutlined },
  CLINIC_ADMIN: { label: 'Clinic Admin', Icon: BusinessOutlined },
  DOCTOR: { label: 'Doctor', Icon: MedicalServicesOutlined },
  RECEPTIONIST: { label: 'Receptionist', Icon: SupportAgentOutlined },
  PATIENT: { label: 'Patient', Icon: PersonOutlined },
};

export default function RoleChip({ role }) {
  const config = ROLES[role];
  if (!config) return null;
  const { label, Icon } = config;

  return (
    <Chip
      size="small"
      icon={<Icon />}
      label={label}
      sx={(theme) => ({
        color: theme.vars.palette.role[role].main,
        backgroundColor: theme.vars.palette.role[role].bg,
        '& .MuiChip-icon': { color: 'inherit' },
      })}
    />
  );
}
