import { Link } from "react-router-dom";
import Admin_UserCRUD from "./Admin_UserCRUD";

const Admin = () => {
    return (
        
        <main >
                <h1>Admins Page</h1>
                    <Link to="/home">Home</Link>

                   <Admin_UserCRUD /> 
        </main>        
        
    )    
    
}

export default Admin
