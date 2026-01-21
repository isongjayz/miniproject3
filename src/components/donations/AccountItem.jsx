const AccountItem = ({ account, onDel2 }) => {
    const { id, bank, number } = account;
    return (
        <li>
            <div>
                <strong>{bank}은행</strong>
                <span>계좌번호: {number}</span>
            </div>
            <button onClick={() => onDel2(id)}>삭제</button>
        </li>
    );
};

export default AccountItem;
