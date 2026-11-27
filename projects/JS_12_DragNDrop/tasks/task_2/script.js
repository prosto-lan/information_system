// Начало перетаскивания: запоминаем id элемента
function dragStart(event) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('Text', event.target.id);
    event.dataTransfer.setDragImage(event.target, 0, 0);
    return true;
}

// Курсор вошёл в область
function dragEnter(event) {
    event.preventDefault();
    return true;
}

// Курсор движется над областью — разрешаем бросать
function dragOver(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    return false;
}

// Завершение перетаскивания — очищаем данные
function dragEnd(event) {
    event.dataTransfer.clearData('Text');
    return true;
}

// Бросание элемента
function dragDrop(event) {
    event.preventDefault();
    event.stopPropagation();

    const itemId = event.dataTransfer.getData('Text');
    const item = document.getElementById(itemId);

    if (item && event.currentTarget) {
        event.currentTarget.appendChild(item);

        // Пример проверки: первый элемент — правильный
        if (itemId === 'firstDragItem') {
            event.currentTarget.style.backgroundColor = '#00AA00'; // зелёный
        } else {
            event.currentTarget.style.backgroundColor = '#AA0000'; // красный
        }
    }

    return false;
}