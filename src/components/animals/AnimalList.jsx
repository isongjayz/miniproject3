import AnimalCard from './AnimalCard';

const AnimalList = ({ items }) => {
    return (
        <ul className="animal-list">
            {items.map((item) => (
                <AnimalCard key={item.id} item={item} />
            ))}
        </ul>
    );
};

export default AnimalList;
