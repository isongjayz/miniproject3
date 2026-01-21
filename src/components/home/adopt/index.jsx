import { Link } from 'react-router-dom';
import animals from '../../../assets/api/data/animals';
import AdoptCard from './AdoptCard';
import './styles.css';

const AdoptCarousel = () => {
    const randomAnimals = [...animals].sort(() => Math.random() - 0.5).slice(0, 5);

    return (
        <section className="home-adopt">
            <div className="inner">
                <div className="home-adopt_head">
                    <h2>입양 대상 동물</h2>
                    <Link className="home-adopt_more" to="/animals">
                        더보기 →
                    </Link>
                </div>

                <ul className="home-adopt_list">
                    {randomAnimals.map((item) => (
                        <li key={item.id}>
                            <AdoptCard item={item} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default AdoptCarousel;
