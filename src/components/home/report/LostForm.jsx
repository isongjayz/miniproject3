import { useState } from 'react';

const LostForm = () => {
    const [obj, setObj] = useState({
        reporter: '',
        phone: '',
        name: '',
        type: '',
        place: '',
        date: '',
    });

    const changeInput = (e) => {
        const { name, value } = e.target;
        setObj({ ...obj, [name]: value });
    };

    const onSubmit = (e) => {
        e.preventDefault();
        alert('분실 동물 신고가 접수되었습니다.');
        setObj({
            reporter: '',
            phone: '',
            name: '',
            type: '',
            place: '',
            date: '',
        });
    };

    return (
        <div>
            <h3>분실 동물 신고</h3>
            <form className="report-box" onSubmit={onSubmit}>
                <p>
                    <label>신고자</label>
                    <input name="reporter" value={obj.reporter} onChange={changeInput} />
                </p>
                <p>
                    <label>연락처</label>
                    <input name="phone" value={obj.phone} onChange={changeInput} />
                </p>
                <p>
                    <label>동물이름</label>
                    <input name="name" value={obj.name} onChange={changeInput} />
                </p>
                <p>
                    <label>동물종류</label>
                    <input name="type" value={obj.type} onChange={changeInput} />
                </p>
                <p>
                    <label>분실장소</label>
                    <input name="place" value={obj.place} onChange={changeInput} />
                </p>
                <p>
                    <label>분실일시</label>
                    <input name="date" value={obj.date} onChange={changeInput} />
                </p>
                <button type="submit">제출</button>
            </form>
        </div>
    );
};

export default LostForm;
