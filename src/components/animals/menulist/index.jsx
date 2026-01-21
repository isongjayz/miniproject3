import MenuItem from './MenuItem';
import './styles.css';

const MenuList = ({ menus, onShow }) => {
    return (
        <ul className="menu">
            {menus.map((menu) => (
                <MenuItem key={menu.id} menu={menu} onShow={onShow} />
            ))}
        </ul>
    );
};

export default MenuList;
