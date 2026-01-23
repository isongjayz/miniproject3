import VisualCarousel from '../components/home/VisualCarousel';
import AdoptCarousel from '../components/home/adopt';
import Support from '../components/home/Support';
import Report from '../components/home/report';
import './Home.css';

const Home = () => {
    return (
        <>
            <VisualCarousel />
            <AdoptCarousel />
            <div className="home-support-report">
                <Support />
                <Report />
            </div>
        </>
    );
};

export default Home;
