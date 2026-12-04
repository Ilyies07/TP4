export default function Avatar({ prenom, avatar }) {
    const contenu = avatar || prenom?.charAt(0).toUpperCase() || "⛔";

    return (
        <div className="avatar">
            {contenu}
        </div>
    );
}