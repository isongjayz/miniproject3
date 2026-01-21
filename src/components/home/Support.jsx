import { useState } from 'react';
import './Support.css';

const Support = () => {
    const [type, setType] = useState('monthly'); // monthly | once
    const [amount, setAmount] = useState('');

    return (
        <section className="home-support">
            <div className="inner">
                <h2>후원하기</h2>

                <div className="radio-row">
                    <label>
                        <input
                            type="radio"
                            name="supportType"
                            checked={type === 'monthly'}
                            onChange={() => setType('monthly')}
                        />
                        정기후원
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="supportType"
                            checked={type === 'once'}
                            onChange={() => setType('once')}
                        />
                        일시후원
                    </label>
                </div>

                {type === 'monthly' && (
                    <div className="amount-row">
                        <button type="button" onClick={() => setAmount('15000')}>
                            15,000원
                        </button>
                        <button type="button" onClick={() => setAmount('20000')}>
                            20,000원
                        </button>
                        <button type="button" onClick={() => setAmount('30000')}>
                            30,000원
                        </button>
                        <input
                            className="amount-input"
                            placeholder="후원 금액 입력"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>
                )}

                {type === 'once' && (
                    <div className="amount-row">
                        <button type="button" onClick={() => setAmount('50000')}>
                            50,000원
                        </button>
                        <button type="button" onClick={() => setAmount('100000')}>
                            100,000원
                        </button>
                        <button type="button" onClick={() => setAmount('150000')}>
                            150,000원
                        </button>
                        <input
                            className="amount-input"
                            placeholder="직접입력"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>
                )}

                <div className="support-actions">
                    <button
                        type="button"
                        className="support-submit"
                        onClick={() => console.log({ type, amount })}
                    >
                        후원 신청
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Support;
