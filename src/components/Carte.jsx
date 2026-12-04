export default function Carte({ children, className }) {
    const classes = ['carte', className].join(' ');
    return (
        <div className={classes}>
            {children}
        </div>
    );
}