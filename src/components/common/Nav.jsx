import { Link } from 'react-router-dom';

const Nav = () => {
    return (
        <nav className="nav">
            <ul className="gnb">
                <li>
                    <Link to="/animals">입양 대상 동물</Link>
                </li>
                <li>
                    <Link to="/inquiry">입양 문의</Link>
                </li>
                <li>
                    <a href="/#report">유기 및 분실 신고</a>
                </li>
                <li>
                    <Link to="/donations">후원</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Nav;
