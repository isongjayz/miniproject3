const AdoptCard = ({ item }) => {
    const { imgUrl, name } = item;

    return (
        <article className="adopt-card">
            <img src={imgUrl} alt={name} />
            <div className="adopt-card_name">{name}</div>
        </article>
    );
};

export default AdoptCard;
