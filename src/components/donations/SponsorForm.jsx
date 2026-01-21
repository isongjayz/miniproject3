import { useRef, useState } from 'react';

const SponsorForm = ({ onAdd1 }) => {
    // 포커스 작업, 첫번째 Input 칸에 Ref 추가
    const nameRef = useRef(null);
    // 1. 상태값 객체 선언
    const [obj, setObj] = useState({
        name: '',
        amount: '',
    });
    // 2. 구조분해
    const { name, id, amount } = obj;
    // 4. 함수처리
    const changeInput = (e) => {
        const { name, value } = e.target;
        setObj({ ...obj, [name]: value });
    };
    const onSubmit = (e) => {
        e.preventDefault();
        // 공백 전송 막기
        if (!name.trim() || !amount.trim()) return;
        // amount 숫자만 입력
        onAdd1(obj);
        // 내용 초기화
        setObj({
            name: '',
            amount: '',
        });
        // 포커스
        nameRef.current.focus();
    };
    return (
        <form className="sponsorAdd" onSubmit={onSubmit}>
            <p>
                <label htmlFor="">이름: </label>
                {/* 3. 요소에 상태와 이름 처리 */}
                <input type="text" value={name} name="name" onChange={changeInput} ref={nameRef} />
            </p>
            <p>
                <label htmlFor="">등록번호: </label>
                <input type="text" value={id} name="id" onChange={changeInput} />
            </p>
            <p>
                <label htmlFor="">금액: </label>
                <input type="text" value={amount} name="amount" onChange={changeInput} />
            </p>
            <p>
                <button type="submit">추가하기</button>
            </p>
        </form>
    );
};

export default SponsorForm;
