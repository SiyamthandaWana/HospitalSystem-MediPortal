import { Link } from "react-router-dom";
import DoctorVisitRecords from "./Doctor_VisitRecords";
import Doctor_patients from "./Doctor_patients";

const Editor = () => {
    return (
        <main >
                <h1>Patients Page</h1>
                    <Link to="/home">Home</Link>

                   {/*<DoctorVisitRecords />*/} 
                   <Doctor_patients />
        </main>
    )
}

export default Editor
