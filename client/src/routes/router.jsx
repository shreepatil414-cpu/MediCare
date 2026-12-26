
import { createBrowserRouter } from "react-router-dom";

import App from "../App";
import PublicLayout from "../layouts/PublicLayout";
import SuperAdminLayout from "../layouts/SuperAdminLayout";
import Dashboard from "../features/super-admin/Dashboard";
import ClinicAdminLayout from "../layouts/ClinicAdminLayout";
import ClinicAdminDashboard from "../features/clinic-admin/Dashboard";
import DoctorLayout from "../layouts/DoctorLayout";
import DoctorDashboard from "../features/doctor/Dashboard";
import ReceptionistLayout from "../layouts/ReceptionistLayout";
import ReceptionistDashboard from "../features/receptionist/Dashboard";
import PatientLayout from "../layouts/PatientLayout";
import PatientDashboard from "../features/patient/Dashboard";


const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <App />,
      },
    ],
  },
  {
    path: "/super-admin",
    element: <SuperAdminLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
  {
    path: "/clinic-admin",
    element: <ClinicAdminLayout />,
    children: [
      {
        index: true,
        element: <ClinicAdminDashboard />,
      },
    ],
  },
  {
    path: "/doctor",
    element: <DoctorLayout />,
    children: [
      {
        index: true,
        element: <DoctorDashboard />,
      },
    ],
  },
  {
    path: "/receptionist",
    element: <ReceptionistLayout />,
    children: [
      {
        index: true,
        element: <ReceptionistDashboard />,
      },
    ],
  },
  {
    path: "/patient",
    element: <PatientLayout />,
    children: [
      {
        index: true,
        element: <PatientDashboard />,
      },
    ],
  }
]);

export default router;
