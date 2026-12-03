import { useContext } from "react";
import UserContext from "./UserContext.jsx";

function Navbar() {
  const username = useContext(UserContext);
  return <h1>{username}</h1>;
}

export default Navbar;
