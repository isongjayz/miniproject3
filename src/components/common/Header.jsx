import { Link } from 'react-router-dom';
import Nav from './Nav';

const Header = () => {
    return (
        <header id="header">
            <div className="inner">
                <h1>
                    <Link to="/">
                        <img src="/images/logo1.jpg" alt="logo" />
                    </Link>
                </h1>
                <Nav />
            </div>
        </header>
    );
};

export default Header;
