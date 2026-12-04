export default function ListeMembres({ membres = [] }) {
    return (
        <div className="liste-membres">
            {membres.map((membre, index) => {
                return (
                    <Carte key={membre.id ?? membre.email ?? index}>
                        <div className="membre-header">
                            <Avatar {...membre} />
                        </div>
                        <div className="membre-info">
                            <Salut {...membre} />
                        </div>
                    </Carte>
                );
            })}
        </div>
    );
}