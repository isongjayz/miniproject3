import SponsorItem from './SponsorItem';

import './SponsorList.css';

const SponsorList = ({ sponsors, onDel1, onDelAll1, onReset1 }) => {
    return (
        <div className="manage-card">
            <div className="manage-card_head">
                <h3>지정 후원 목록</h3>
                <div className="manage-card_actions">
                    <button type="button" onClick={onDelAll1}>
                        모두 삭제
                    </button>
                    <button type="button" onClick={onReset1}>
                        초기복원
                    </button>
                </div>
            </div>

            <ul className="manage-list">
                {sponsors.map((sponsor) => (
                    <SponsorItem key={sponsor.id} sponsor={sponsor} onDel1={onDel1} />
                ))}
            </ul>
        </div>
    );
};

export default SponsorList;
