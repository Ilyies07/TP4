export default function Avatar({ prenom }) {
    const contenu = prenom?.charAt(0).toUpperCase() || '⛔';

    return (
        <div className={"avatar"}>
            {contenu}
        </div>
    );
}