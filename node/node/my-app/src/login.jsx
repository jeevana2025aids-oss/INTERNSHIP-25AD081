import{useNavigate} from "react-rout"
function login(){
    const navigate=useNavigate();
    function handlelogin(){
        navigate("/attendance");
    }
    return(
        <div>
           <h1>student login</h1>
           <button onClick={handlelogin}>
              login
           </button>
        </div>
    );
}

export default login;