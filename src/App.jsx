import Carte from "./components/Carte.jsx";
import Salut from "./components/Salut.jsx";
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
        </div>
    );
}