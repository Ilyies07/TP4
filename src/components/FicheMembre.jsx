import InfosPersonnelles from "./InfosPersonnelles.jsx";
import Avatar from "./Avatar.jsx";

export default function FicheMembre({ membre }) {
    return (
        <div>
            <InfosPersonnelles {...membre} />
            <Avatar {...membre} />
        </div>
    );
}