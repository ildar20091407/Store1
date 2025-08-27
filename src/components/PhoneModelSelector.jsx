import React, { useState } from 'react';
import s from './PhoneModelSelector.module.scss';
import ArrowUp from '../assets/images/Vector (9).png';
import ArrowDown from '../assets/images/Vector (10).png';

const PhoneModelSelector = ({ onModelSelect, model }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedModel, setSelectedModel] = useState(model);
    const [openBrand, setOpenBrand] = useState(null);

    const phoneModels = {
        Apple: [
            'iPhone 12',
            'iPhone 12 Max',
            'iPhone 13',
            'iPhone 13 Pro Max',
            'iPhone 14',
        ],
        INOI: [],
        Nokia: [],
        Oppo: [],
        Xiaomi: [],
        Realme: [],
        Samsung: [],
        Sony: [],
        Vivo: [],
    };

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const toggleBrand = (brand) => {
        setOpenBrand(openBrand === brand ? null : brand);
    };

    const handleModelSelect = (model, brand) => {
        setSelectedModel(model);
        setIsOpen(false);
        setOpenBrand(null);
        onModelSelect({ model, brand}); //  Передаем объект с model, brand
    };

    return (
        <div className={s.phoneModelSelector}>
            <div className={s.selectorHeader} onClick={toggleDropdown}>
                <span>{selectedModel || 'Выбрать модель телефона'}</span>
                <img src={isOpen ? ArrowUp : ArrowDown} alt={isOpen ? 'Свернуть' : 'Развернуть'} />
            </div>

            {isOpen && (
                <div className={s.modelList}>
                    {Object.keys(phoneModels).map((brand) => (
                        <div key={brand} className={s.brandSection}>
                            <div className={s.brandTitle} onClick={() => toggleBrand(brand)}>
                                {brand}
                                <img src={openBrand === brand ? ArrowUp : ArrowDown} alt={openBrand === brand ? 'Свернуть' : 'Развернуть'} />
                            </div>
                            {openBrand === brand && phoneModels[brand].length > 0 && (
                                <div className={s.modelItems}>
                                    {phoneModels[brand].map((model) => (
                                        <div
                                            key={model}
                                            className={s.modelItem}
                                            onClick={() => handleModelSelect(model, brand)}
                                            role="button"
                                            tabIndex="0"
                                        >
                                            <p>{model}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PhoneModelSelector;