import { Link } from "react-router-dom";
import Patient_CRUD from "./Patient_CRUD";

const Patient = () => {
    return (        
        <main >
                <h1>Patient's Page</h1>
                <Link to="/home">Home</Link>

                <Patient_CRUD /> 
        </main>  
        
    )
    
}

export default Patient