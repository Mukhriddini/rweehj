// Задание 1. Класс «Человек»
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`Привет, я ${this.name}, мне ${this.age} лет.`);
    }
}

console.log('=== Задание 1: Человек ===');
const person1 = new Person('Анна', 25);
const person2 = new Person('Иван', 30);
person1.introduce();
person2.introduce();


// Задание 2. Класс «Прямоугольник»
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

console.log('\n=== Задание 2: Прямоугольник ===');
const rect = new Rectangle(5, 10);
console.log('Площадь:', rect.getArea());
console.log('Периметр:', rect.getPerimeter());


// Задание 3. Класс «Счётчик»
class Counter {
    constructor() {
        this.count = 0;
    }

    increment() {
        this.count++;
    }

    decrement() {
        this.count--;
    }

    getValue() {
        return this.count;
    }
}

console.log('\n=== Задание 3: Счётчик ===');
const counter = new Counter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log('Значение счётчика:', counter.getValue());


// Задание 4. Класс «Книга»
class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    getInfo() {
        return `${this.title} (${this.year}) — ${this.author}`;
    }
}

console.log('\n=== Задание 4: Книга ===');
const book1 = new Book('1984', 'Джордж Оруэлл', 1949);
const book2 = new Book('Мастер и Маргарита', 'Михаил Булгаков', 1967);
const book3 = new Book('Преступление и наказание', 'Фёдор Достоевский', 1866);
console.log(book1.getInfo());
console.log(book2.getInfo());
console.log(book3.getInfo());


// Задание 5. Класс «Таймер обратного отсчёта»
class CountdownTimer {
    constructor(seconds) {
        this.seconds = seconds;
        this.intervalId = null;
    }

    start() {
        console.log(`Таймер запущен: ${this.seconds} сек`);
        this.intervalId = setInterval(() => {
            if (this.seconds > 0) {
                console.log(this.seconds);
                this.seconds--;
            } else {
                console.log('Время вышло!');
                clearInterval(this.intervalId);
            }
        }, 1000);
    }

    reset(newSeconds) {
        this.seconds = newSeconds;
        console.log(`Таймер сброшен на ${newSeconds} сек`);
    }
}

console.log('\n=== Задание 5: Таймер обратного отсчёта ===');
const timer = new CountdownTimer(5);
timer.start();
// Для проверки сброса раскомментируйте:
// setTimeout(() => timer.reset(3), 2000);


// Задание 6. Класс «Корзина покупок»
class ShoppingCart {
    constructor() {
        this.items = [];
    }

    addItem(item) {
        this.items.push(item);
        console.log(`Товар "${item}" добавлен`);
    }

    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
            console.log(`Товар "${item}" удалён`);
        } else {
            console.log(`Товар "${item}" не найден`);
        }
    }

    getTotalItems() {
        return this.items.length;
    }

    showItems() {
        console.log('Товары в корзине:', this.items.join(', ') || 'корзина пуста');
    }
}

console.log('\n=== Задание 6: Корзина покупок ===');
const cart = new ShoppingCart();
cart.addItem('Хлеб');
cart.addItem('Молоко');
cart.addItem('Яйца');
cart.showItems();
cart.removeItem('Молоко');
console.log('Всего товаров:', cart.getTotalItems());
cart.showItems();


// Задание 7. Класс «Пароль»
class Password {
    constructor(value) {
        this.value = value;
    }

    isValid() {
        return this.value.length >= 8;
    }

    mask() {
        if (this.value.length <= 3) return '*'.repeat(this.value.length);
        const firstThree = this.value.slice(0, 3);
        const maskedPart = '*'.repeat(this.value.length - 3);
        return firstThree + maskedPart;
    }
}

console.log('\n=== Задание 7: Пароль ===');
const pass1 = new Password('pass1234');
console.log(`Пароль: ${pass1.value}, Валидный: ${pass1.isValid()}, Маска: ${pass1.mask()}`);
const pass2 = new Password('short');
console.log(`Пароль: ${pass2.value}, Валидный: ${pass2.isValid()}, Маска: ${pass2.mask()}`);


// Задание 8. Класс «Календарь»
class SimpleCalendar {
    constructor(day, month, year) {
        this.day = day;
        this.month = month;
        this.year = year;
    }

    getDateString() {
        const formattedDay = this.day.toString().padStart(2, '0');
        const formattedMonth = this.month.toString().padStart(2, '0');
        return `${formattedDay}.${formattedMonth}.${this.year}`;
    }
}

console.log('\n=== Задание 8: Календарь ===');
const date1 = new SimpleCalendar(5, 3, 2024);
const date2 = new SimpleCalendar(15, 11, 2023);
console.log(date1.getDateString());
console.log(date2.getDateString());


// Задание 9. Класс «Калькулятор»
class Calculator {
    calculate(a, b, operation) {
        switch (operation) {
            case '+':
                return a + b;
            case '-':
                return a - b;
            case '*':
                return a * b;
            case '/':
                return b !== 0 ? a / b : 'Ошибка: деление на ноль';
            default:
                return null;
        }
    }
}

console.log('\n=== Задание 9: Калькулятор ===');
const calc = new Calculator();
console.log('5 + 3 =', calc.calculate(5, 3, '+'));
console.log('10 - 4 =', calc.calculate(10, 4, '-'));
console.log('6 * 7 =', calc.calculate(6, 7, '*'));
console.log('20 / 5 =', calc.calculate(20, 5, '/'));
console.log('10 / 0 =', calc.calculate(10, 0, '/'));
console.log('Неизвестная операция:', calc.calculate(5, 3, '^'));


// Задание 10. Класс «Игрок»
class Player {
    constructor(name, health = 100, level = 1) {
        this.name = name;
        this.health = health;
        this.level = level;
    }

    takeDamage(amount) {
        this.health = Math.max(0, this.health - amount);
        console.log(`${this.name} получил урон ${amount}. Здоровье: ${this.health}`);
    }

    heal(amount) {
        this.health = Math.min(100, this.health + amount);
        console.log(`${this.name} вылечился на ${amount}. Здоровье: ${this.health}`);
    }

    levelUp() {
        this.level++;
        console.log(`${this.name} повысил уровень до ${this.level}`);
    }

    getStatus() {
        console.log(`Состояние: ${this.name}, уровень ${this.level}, здоровье ${this.health}`);
    }
}

console.log('\n=== Задание 10: Игрок ===');
const player = new Player('Герой');
player.getStatus();
player.takeDamage(30);
player.takeDamage(80); // Проверка, что здоровье не уходит в минус
player.heal(40);
player.levelUp();
player.getStatus();