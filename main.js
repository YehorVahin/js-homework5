console.log('Домашнє завдання 17');

/*
 * Завдання 1. Реалізувати counter(n) через замикання.
 * Без аргументу значення збільшується на 1; скінченне число встановлює його.
 * Некоректний аргумент повертає false без зміни значення.
 */

const counter = (function () {
  let current = 0;

  return function (n) {
    if (arguments.length === 0) {
      current += 1;
      return current;
    }

    if (!Number.isFinite(n)) {
      return false;
    }

    current = n;
    return current;
  };
})();

console.log('\n1. counter');
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter(100)); // 100
console.log(counter()); // 101
console.log(counter(0)); // 0
console.log(counter()); // 1

/*
 * Завдання 2. Реалізувати counterFactory з початковим значенням 0.
 * value() читає стан; value(n) задає скінченне число або повертає false
 * без зміни стану; increment() і decrement() змінюють стан на 1.
 */

const counterFactory = (function () {
  let current = 0;

  return {
    value: function (n) {
      if (arguments.length === 0) {
        return current;
      }

      if (!Number.isFinite(n)) {
        return false;
      }

      current = n;
      return current;
    },

    increment: function () {
      current += 1;
      return current;
    },

    decrement: function () {
      current -= 1;
      return current;
    },
  };
})();

console.log('\n2. counterFactory');
console.log(counterFactory.value()); // 0
counterFactory.increment();
counterFactory.increment();
console.log(counterFactory.value()); // 2
console.log(counterFactory.value(100)); // 100
counterFactory.decrement();
console.log(counterFactory.value()); // 99
console.log(counterFactory.value('abc')); // false
console.log(counterFactory.value()); // 99 – стан не змінився

/*
 * Завдання 3. Реалізувати myPow(a, b, myPrint) рекурсивно.
 * a – скінченне число; b – ціле число; myPrint(a,b,result) – функція.
 * Базовий випадок b === 0 повертає 1. Додатні та від'ємні степені підтримуються.
 * Неправильні типи аргументів і callback викликають TypeError.
 * Нецілий степінь або 0 у від'ємному степені викликає RangeError.
 * myPrint повертає рядок 'a^b=result', який повертається з myPow.
 */

function myPrint(a, b, result) {
  return `${a}^${b}=${result}`;
}

function myPow(a, b, myPrint) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new TypeError('Основа і степінь мають бути скінченними числами');
  }

  if (typeof myPrint !== 'function') {
    throw new TypeError('Третій аргумент має бути функцією');
  }

  if (!Number.isInteger(b)) {
    throw new RangeError('Степінь має бути цілим числом');
  }

  if (a === 0 && b < 0) {
    throw new RangeError("Нуль не можна піднести до від'ємного степеня");
  }

  // Рекурсія винесена у внутрішню функцію, щоб перевірки
  // та виклик myPrint виконувалися лише один раз.
  function calculate(base, exponent) {
    if (exponent === 0) {
      return 1; // базовий випадок
    }

    if (exponent < 0) {
      return 1 / calculate(base, -exponent); // від'ємний степінь
    }

    return base * calculate(base, exponent - 1); // рекурсивний крок
  }

  return myPrint(a, b, calculate(a, b));
}

console.log('\n3. myPow');
console.log(myPow(3, 4, myPrint)); // 3^4=81
console.log(myPow(2, 3, myPrint)); // 2^3=8
console.log(myPow(2, 0, myPrint)); // 2^0=1
console.log(myPow(2, -2, myPrint)); // 2^-2=0.25

// Очікувана помилка: після неї програма продовжує роботу.
try {
  console.log(myPow(0, -1, myPrint));
} catch (error) {
  console.log(`${error.name}: ${error.message}`); // RangeError: ...
}

/*
 * Завдання 4. myMax(arr) використовує Math.max.apply для непорожнього
 * масиву скінченних чисел. Порожній або некоректний масив повертає null.
 * Елементи масиву стають аргументами функції, а їхня кількість обмежена,
 * тому такий спосіб підходить лише для невеликих масивів.
 */

function myMax(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return null;
  }

  // [...arr] перетворює пропуски на undefined, щоб every їх перевірив.
  if (![...arr].every((item) => Number.isFinite(item))) {
    return null;
  }

  return Math.max.apply(null, arr);
}

console.log('\n4. myMax');
console.log(myMax([12, 23, 100])); // 100
console.log(myMax([])); // null
console.log(myMax([1, '2', 3])); // null

/*
 * Завдання 5. myMul(a, b) множить два числа. Через bind створити myDouble
 * і myTriple, зафіксувавши перший аргумент; їхні тіла не виконують множення.
 */

function myMul(a, b) {
  return a * b;
}

const myDouble = myMul.bind(null, 2);
const myTriple = myMul.bind(null, 3);

console.log('\n5. myMul, myDouble, myTriple');
console.log(myMul(5, 6)); // 30
console.log(myDouble(4)); // 8
console.log(myTriple(4)); // 12
