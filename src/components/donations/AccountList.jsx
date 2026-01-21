import AccountItem from './AccountItem';

import './SponsorList.css';

const AccountList = ({ accounts, onDel2, onDelAll2, onReset2 }) => {
    return (
        <div className="manage-card">
            <div className="manage-card_head">
                <h3>결제계좌 목록</h3>
            </div>

            <div className="manage-card_rep">
                <select>
                    <option>대표 계좌 설정</option>
                    {accounts.map((a) => (
                        <option key={a.id} value={a.id}>
                            {a.bank} ({a.number})
                        </option>
                    ))}
                </select>
            </div>

            <ul className="manage-list">
                {accounts.map((account) => (
                    <AccountItem key={account.id} account={account} onDel2={onDel2} />
                ))}
            </ul>

            <div className="manage-card_footer">
                <button type="button" onClick={onDelAll2}>
                    모두 삭제
                </button>
                <button type="button" onClick={onReset2}>
                    초기복원
                </button>
            </div>
        </div>
    );
};

export default AccountList;
