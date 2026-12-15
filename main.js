// ============================================
// ЭТАП 1. Подготовка — находим элементы
// ============================================

const inputElement = document.querySelector('#input-task');
const buttonElement = document.querySelector('#add-button');
const taskElement = document.querySelector('#tasks');


// ============================================
// ЭТАП 1. Добавление задачи по кнопке
// ============================================

buttonElement.addEventListener('click', () => {
    // Шаг 1.2 — читаем input и обрезаем пробелы
    const input = inputElement.value.trim();

    // Шаг 1.3 — если пусто, выходим (ничего не добавляем)
    if (input === '') return;

    // Шаг 1.4 — создаём <li> и кладём в него текст задачи
    const li = document.createElement('li');
    li.textContent = input;

    // Шаг 1.5 — создаём кнопку ✕ с классом del и кладём её внутрь <li>
    const buttonDel = document.createElement('button');
    buttonDel.textContent = '✕';
    buttonDel.classList.add('del');
    li.append(buttonDel);

    // Шаг 1.6 — добавляем <li> в список <ul>
    taskElement.append(li);

    // Шаг 1.7 — очищаем поле и возвращаем фокус
    inputElement.value = '';
    inputElement.focus();

    // Этап 5 — пересчитываем счётчик после добавления
    updateCounter();
});


// ============================================
// ЭТАП 2 + 4. Делегирование: удаление и отметка "выполнено"
// Один слушатель на весь <ul> — работает и для новых задач
// ============================================

taskElement.addEventListener('click', (e) => {
    // Шаг 2.2 — проверяем: кликнули по кнопке с классом del?
    if (e.target.classList.contains('del')) {
        // Шаг 2.3 — находим ближайший <li> вверх и удаляем его
        e.target.closest('li').remove();

        // Этап 5 — пересчитываем счётчик после удаления
        updateCounter();

        // Важно: выходим, чтобы клик по кнопке не пошёл в проверку ниже
        return;
    }

    // Шаг 4.2 — если кликнули по самому <li> (по тексту задачи)
    if (e.target.tagName === 'LI') {
        // переключаем класс done (добавить, если нет / убрать, если есть)
        e.target.classList.toggle('done');

        // Этап 5 — пересчитываем счётчик после переключения
        updateCounter();
    }
});


// ============================================
// ЭТАП 3. Добавление по Enter
// ============================================

inputElement.addEventListener('keydown', (e) => {
    // Шаг 3.2 — если нажата клавиша Enter
    if (e.key === 'Enter') {
        // Шаг 3.3 — программно "нажимаем" кнопку Add
        // (логика добавления не дублируется — сработает тот же обработчик)
        buttonElement.click();
    }
});


// ============================================
// ЭТАП 5. Счётчик оставшихся задач
// ============================================

function updateCounter() {
    // всего задач в списке
    const total = taskElement.children.length;

    // сколько из них отмечено как выполненные
    const done = document.querySelectorAll('li.done').length;

    // сколько осталось
    const remaining = total - done;

    // находим элемент счётчика и записываем число
    const counter = document.querySelector('#counter');
    counter.textContent = remaining;
}