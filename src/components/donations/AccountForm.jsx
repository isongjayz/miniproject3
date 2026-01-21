import { useRef, useState } from 'react';

const AccountForm = ({ onAdd2 }) => {
    const bankRef = useRef(null);
    const [obj, setObj] = useState({
        bank: '',
        number: '',
    });
    const { bank, number } = obj;

    const changeInput = (e) => {
        // name 속성
        const { name, value } = e.target;
        setObj({ ...obj, [name]: value });
    };
    const onSubmit = (e) => {
        e.preventDefault();
        if (!bank.trim() || !number.trim()) return;
        // number 숫자만 입력
        onAdd2(obj);
        setObj({ bank: '', number: '' });
        bankRef.current.focus();
    };

    return (
        <form className="accountAdd" onSubmit={onSubmit}>
            <p>
                <label htmlFor="">은행: </label>
                <input type="text" value={bank} name="bank" onChange={changeInput} ref={bankRef} />
            </p>
            <p>
                <label htmlFor="">계좌번호: </label>
                <input type="text" value={number} name="number" onChange={changeInput} />
            </p>
            <button type="submit">추가하기</button>
        </form>
    );
};

export default AccountForm;
