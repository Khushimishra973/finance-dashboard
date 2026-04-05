// import { useContext } from "react";
// import { AppContext } from "../context/AppContext";

const RoleSwitcher = () => {
//   const { role, setRole } = useContext(AppContext);

  return (
<select className="role-select">
  <option value="viewer">Viewer</option>
  <option value="admin">Admin</option>
</select>
  );
};

export default RoleSwitcher;