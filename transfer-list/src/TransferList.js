import React, { useState } from 'react';
import Container from './Container';
import Controls from './Controls';

const TransferList = ({ initialItems }) => {
    const [leftItems, setLeftItems] = useState(initialItems);
    const [rightItems, setRightItems] = useState([]);
    const [selectedLeft, setSelectedLeft] = useState([]);
    const [selectedRight, setSelectedRight] = useState([]);

    const handleSelectLeft = (id) => {
        setSelectedLeft((prev) => {
            return prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id];
        });
    };

    const handleSelectRight = (id) => {
        setSelectedRight((prev) => {
            return prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id];
        });
    };

    const transferToRight = () => {
        const newLeftItems = leftItems.filter(item => !selectedLeft.includes(item.id));
        const newRightItems = [
            ...rightItems,
            ...leftItems.filter(item => selectedLeft.includes(item.id))
        ];
        setLeftItems(newLeftItems);
        setRightItems(newRightItems);
        setSelectedLeft([]);
    };

    const transferToLeft = () => {
        const newRightItems = rightItems.filter(item => !selectedRight.includes(item.id));
        const newLeftItems = [
            ...leftItems,
            ...rightItems.filter(item => selectedRight.includes(item.id))
        ];
        setRightItems(newRightItems);
        setLeftItems(newLeftItems);
        setSelectedRight([]);
    };

    return (
        <div>
            <Container
                items={leftItems}
                selectedItems={selectedLeft}
                onSelect={handleSelectLeft}
            />

            <Controls
                transferToRight={transferToRight}
                transferToLeft={transferToLeft}
                disabledLeft={!selectedLeft.length}
                disabledRight={!selectedRight.length}
            />

            <Container
                items={rightItems}
                selectedItems={selectedRight}
                onSelect={handleSelectRight}
            />
        </div>
    );
};

export default TransferList;