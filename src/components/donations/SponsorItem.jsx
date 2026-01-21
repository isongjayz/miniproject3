const SponsorItem = ({ sponsor, onDel1 }) => {
    const { id, name, amount, imgUrl } = sponsor;
    return (
        <li className="sponsored">
            <p>
                <img src={imgUrl} alt="" />
            </p>
            <div>
                <strong>이름: {name}</strong>
                <span>등록번호: {id}</span>
                <span>금액: {amount}</span>
            </div>
            <button onClick={() => onDel1(id)}>삭제</button>
        </li>
    );
};

export default SponsorItem;
