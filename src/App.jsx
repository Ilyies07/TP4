import Carte from "./components/Carte.jsx";
import Salut from "./components/Salut.jsx";
import FicheMembre from "./components/FicheMembre.jsx";

export default function App() {
    return (
        <div>
            <Salut prenom={"John"} nom={"Doe"} />

            <Salut prenom={"Jane"} nom={"Doe"} ville={"Las Vegas"} />

            <Carte className={"carte-sombre"}>
                <Salut prenom={"Jane"} nom={"Doe"} ville={"Las Vegas"} />
                <Salut prenom={"John"} nom={"Doe"} />
                <Salut prenom={"Jane"} nom={"Doe"} ville={"Las Vegas"} />
            </Carte>

            <FicheMembre
                membre={{
                    prenom: "John",
                    nom: "Doe",
                    age: 33,
                    ville: "Miami",
                    email: "john@doe.com"
                }}
            />
        </div>
    );
}