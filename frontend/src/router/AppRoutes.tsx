import { Routes } from "react-router-dom";
import PublicRoutes from "./Pages/PublicRoute";

function AppRoutes() {

  return (
    <Routes>
        {PublicRoutes()}
    </Routes>
  )
}

export default AppRoutes;