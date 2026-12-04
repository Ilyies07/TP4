function Salut({ prenom, nom, ville }) {
    return (
        <p>
            {ville
                ? `Bonjour ${prenom} de ${ville} ! Bienvenue sur ReactCamp.`
                : `Bonjour ${prenom} ${nom} ! Bienvenue sur ReactCamp.`}
        </p>
    );
}

export default Salut;