import './style.css';

const AnimalCard = ({ item }) => {
    const { imgUrl, name, desc, gender, age } = item;

    return (
        <li className="animal-card">
            <img src={imgUrl} alt={name} />
            <p className="animal-card_name">{name}</p>
            <p className="animal-card_meta">
                {gender} / {age}살
            </p>
            <p className="animal-card_desc">{desc}</p>
        </li>
    );
};

export default AnimalCard;
