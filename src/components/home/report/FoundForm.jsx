import { useState } from 'react';

const FoundForm = () => {
    const [obj, setObj] = useState({
        place: '',
        date: '',
        type: '',
        desc: '',
    });

    const changeInput = (e) => {
        const { name, value } = e.target;
        setObj({ ...obj, [name]: value });
    };

    const onSubmit = (e) => {
        e.preventDefault();
        alert('유기 동물 신고가 접수되었습니다.');
        setObj({ place: '', date: '', type: '', desc: '' });
    };

    return (
        <div>
            <h3>유기 동물 신고</h3>
            <form className="report-box" onSubmit={onSubmit}>
                <p>
                    <label>발견 장소</label>
                    <input name="place" value={obj.place} onChange={changeInput} />
                </p>
                <p>
                    <label>발견 일시</label>
                    <input name="date" value={obj.date} onChange={changeInput} />
                </p>
                <p>
                    <label>동물 종류</label>
                    <input name="type" value={obj.type} onChange={changeInput} />
                </p>
                <p>
                    <label>특이사항</label>
                    <input name="desc" value={obj.desc} onChange={changeInput} />
                </p>
                <button type="submit">제출</button>
            </form>
        </div>
    );
};

export default FoundForm;
