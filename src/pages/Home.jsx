import VisualCarousel from '../components/home/VisualCarousel';
import AdoptCarousel from '../components/home/adopt';
import Support from '../components/home/Support';
import Report from '../components/home/report';

const Home = () => {
    return (
        <>
            <VisualCarousel />
            <AdoptCarousel />
            <Support />
            <Report />
        </>
    );
};

export default Home;
