import { useState } from 'react';

const AnimalForm = ({ onSort, onSearch }) => {
    const [text, setText] = useState('');
    // 검색 엔터 -> Submit -> 페이지 새로고침 -> preventDefault로 막아줌
    const onSubmit = (e) => {
        e.preventDefault();
        onSearch(text);
    };
    const onSelelect = (e) => {
        e.preventDefault();
        const { value } = e.target;
        onSort(value);
    };
    const changeInput = (e) => {
        // 글씨가 써지는 부분 -> onChange
        const { value } = e.target;
        setText(value);
    };
    return (
        <form className="form" onSubmit={onSubmit}>
            <p>
                <input
                    type="text"
                    name="text"
                    placeholder="특징을 입력하세요"
                    value={text}
                    onChange={changeInput}
                />
                <button type="submit">검색</button>
            </p>
            <select onChange={onSelelect}>
                <option value=""> </option>
                <option value="date">등록순</option>
                <option value="sponsored">후원자순</option>
            </select>
        </form>
    );
};

export default AnimalForm;
