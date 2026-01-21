import FoundForm from './FoundForm';
import LostForm from './LostForm';
import './styles.css';

const Report = () => {
    return (
        <section className="home-report" id="report">
            <div className="inner">
                <h2>유기/분실 신고</h2>
                <div className="home-report-box">
                    <FoundForm />
                    <LostForm />
                </div>
            </div>
        </section>
    );
};

export default Report;
