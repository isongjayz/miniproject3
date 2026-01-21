import { useRef, useState } from 'react';
import { sponsors as sponsorData } from '../assets/api/data/donations';
import { accounts as accountData } from '../assets/api/data/donations';

import SponsorList from '../components/donations/SponsorList';
import AccountList from '../components/donations/AccountList';
import SponsorForm from '../components/donations/SponsorForm';
import AccountForm from '../components/donations/AccountForm';

import './Donations.css';

const Donations = () => {
    const [sponsors, setSponsors] = useState(sponsorData);
    const [accounts, setAccounts] = useState(accountData);

    // 고유번호
    const no1 = useRef(sponsors.length + 1);
    const no2 = useRef(accounts.length + 1);

    // setX(상태값.filter((현재값) => 현재값.id !== 매개변수));
    const onDel1 = (id) => {
        setSponsors(sponsors.filter((sponsor) => sponsor.id !== id));
    };
    const onDel2 = (id) => {
        setAccounts(accounts.filter((account) => account.id !== id));
    };
    // setX([...상태값, { id: no.current++, 키:값, 키:값}]);
    const onAdd1 = (obj) => {
        setSponsors([...sponsors, { id: no1.current++, ...obj }]);
    };
    const onAdd2 = (obj) => {
        setAccounts([...accounts, { id: no2.current++, ...obj }]);
    };

    const onDelAll1 = () => {
        setSponsors([]);
    };
    const onDelAll2 = () => {
        setAccounts([]);
    };
    const onReset1 = () => {
        setSponsors(sponsorData);
    };
    const onReset2 = () => {
        setAccounts(accountData);
    };

    return (
        <>
            <section className="donations-page">
                <div className="inner">
                    <div className="donations-boxs">
                        <div className="donations-box">
                            <SponsorList
                                sponsors={sponsors}
                                onDel1={onDel1}
                                onDelAll1={onDelAll1}
                                onReset1={onReset1}
                            />

                            <div className="donations-form">
                                <h3 className="donations-form_title">추가 후원하기</h3>
                                <SponsorForm onAdd1={onAdd1} />
                            </div>
                        </div>

                        <div className="donations-box">
                            <AccountList
                                accounts={accounts}
                                onDel2={onDel2}
                                onDelAll2={onDelAll2}
                                onReset2={onReset2}
                            />

                            <div className="donations-form">
                                <h3 className="donations-form_title">결제계좌 등록</h3>
                                <AccountForm onAdd2={onAdd2} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
export default Donations;
