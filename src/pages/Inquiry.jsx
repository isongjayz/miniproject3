import { useState } from 'react';
import './Inquiry.css';

const Inquiry = () => {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        petType: '',
        experience: '',
        message: '',
    });

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const onSubmit = (e) => {
        e.preventDefault();
        alert('입양문의가 접수되었습니다.');
        setForm({ name: '', phone: '', petType: '', experience: '', message: '' });
    };

    return (
        <section className="inquiry">
            <div className="inner">
                <h2 className="inquiry_title">입양문의</h2>

                <form className="inquiry_form" onSubmit={onSubmit}>
                    <div className="row">
                        <label>이름</label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={onChange}
                            placeholder="성함"
                        />
                    </div>

                    <div className="row">
                        <label>연락처</label>
                        <input
                            type="text"
                            name="phone"
                            value={form.phone}
                            onChange={onChange}
                            placeholder="010-0000-0000"
                        />
                    </div>

                    <div className="row">
                        <label>찾는 품종</label>
                        <input
                            type="text"
                            name="petType"
                            value={form.petType}
                            onChange={onChange}
                            placeholder="예) 강아지 or 고양이 or 토끼"
                        />
                    </div>

                    <div className="row">
                        <label>동물 키운 경험(유/무)</label>
                        <select name="experience" value={form.experience} onChange={onChange}>
                            <option value="">선택</option>
                            <option value="yes">유</option>
                            <option value="no">무</option>
                        </select>
                    </div>

                    <div className="row">
                        <label>기타 사항</label>
                        <textarea
                            name="message"
                            value={form.message}
                            onChange={onChange}
                            placeholder="추가로 궁금한 점을 적어주세요"
                        />
                    </div>

                    <button className="inquiry_submit" type="submit">
                        작성
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Inquiry;
