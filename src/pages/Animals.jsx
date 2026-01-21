import AnimalList from '../components/animals/AnimalList';
import animals from '../assets/api/data/animals';

import { useState } from 'react';
import MenuList from '../components/animals/menulist';
import AnimalForm from '../components/animals/AnimalForm';

import './Animals.css';

const Animals = () => {
    // 상태
    // 보여줄 데이터(animals)
    const [items, setItems] = useState(animals);
    const [menus, setMenus] = useState([
        { id: 1, name: 'all', isClass: true, text: '전체' },
        { id: 2, name: 'dog', isClass: false, text: '강아지' },
        { id: 3, name: 'cat', isClass: false, text: '고양이' },
        { id: 4, name: 'rabbit', isClass: false, text: '기타' },
    ]);

    // 메뉴 선택 필터
    const onShow = (type) => {
        if (type === 'all') {
            setItems(animals);
        } else {
            const newData = animals.filter((a) => a.type === type);
            setItems(newData);
        }

        // 메뉴 버튼 활성화
        setMenus(
            menus.map((menu) =>
                menu.name === type ? { ...menu, isClass: true } : { ...menu, isClass: false }
            )
        );
    };

    // 정렬
    const onSort = (value) => {
        if (value) {
            const newData = [...items].sort((a, b) => (a[value] > b[value] ? 1 : -1));
            setItems(newData);
        }
    };

    // 검색
    const onSearch = (text) => {
        const newData = animals.filter((animal) =>
            animal.desc.toLowerCase().includes(text.toLowerCase())
        );
        setItems(newData);
    };

    return (
        <>
            <section className="animals-page">
                <div className="inner">
                    <h2 className="animals-title">입양 대상 동물</h2>

                    <div className="animals-controls">
                        <div className="animals-left">
                            <p className="animals-count">총 {items.length}마리</p>
                            <MenuList menus={menus} onShow={onShow} />
                        </div>

                        <AnimalForm onSort={onSort} onSearch={onSearch} />
                    </div>

                    <AnimalList items={items} />
                </div>
            </section>
        </>
    );
};

export default Animals;
