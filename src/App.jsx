import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/common/Layout';

import Home from './pages/Home';
import Animals from './pages/Animals';
import Inquiry from './pages/Inquiry';
import Donations from './pages/Donations';

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="animals" element={<Animals />} />
                    <Route path="inquiry" element={<Inquiry />} />
                    <Route path="donations" element={<Donations />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;
