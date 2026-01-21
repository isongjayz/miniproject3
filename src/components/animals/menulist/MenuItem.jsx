const MenuItem = ({ menu, onShow }) => {
    const { id, name, isClass, text } = menu;
    // isClass의 값에 따라 on 붙이기/떼기
    return (
        // onClick -> 값을 전달 id
        <li className={isClass ? 'on' : ''} onClick={() => onShow(name)}>
            {text}
        </li>
    );
};

export default MenuItem;
