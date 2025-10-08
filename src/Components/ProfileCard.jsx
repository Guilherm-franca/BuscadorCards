import './ProfileCard.css';

function ProfileCard({ name, age, isStudent }) {
    const handleClick = () => {
        alert(`Nome: ${name}`);
    };
    return (
        <div className="profile-card">
            <p>{name} - {age} anos</p>
            <p>{isStudent ? 'Estudante' : 'Não é estudante'}</p>
            <button onClick={handleClick}>Mostrar Nome</button>
        </div>
    );
}

export default ProfileCard;
