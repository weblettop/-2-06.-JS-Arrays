// 0 Створити числовий масив та проініціалізувати його (*випадковими числами).

const nums = Array.from({ length: 5 }, () => Math.floor(Math.random() * 100))
console.log(nums)
// 1 Видалити останній і початковий елемент з масиву, додати елемент до початку і кінця.

let numsDelAddFirstEnd = [...nums]
function delAdd(arr0, first, last) {
  const arr = [...arr0]
  arr.pop()
  arr.shift()
  arr.unshift(first)
  arr.push(last)
  return arr
}
console.log(delAdd(numsDelAddFirstEnd, 'hh ', 'gg'))

// 2 Вивести розмір масиву.
console.log(nums.length)

// 3 Зробити копію масиву.
const numsCopy = Array.from(nums)
console.log(numsCopy)

// // Не використовувати методи перебору масивів (forEach, filter, map, findIndex), а використати цикли
// 4 Вивести елементи з парними індексами.

for (let i = 0; i < nums.length; i += 2) {
  console.log(nums[i])
}

// 5 Знайти добуток елементів масиву.
let numsSum = 0
for (let i = 0; i < nums.length; i++) {
  numsSum += nums[i]
}
console.log(numsSum)

// 6 *Задано масив з описом телефонів з полями id, brand, model, color, price, RAM, ... (можна обрати будь-яку іншу сутність). Можна згенерувати дані за допомогою ШІ.
// - Сформувати розмітку для карток. (*Застилізувати картки.)
// - Знайти середню ціну телефонів.
// - *Знайти кількість телефонів з RAM 4, 6, 8, 12 ГБ (можна спробувати накопичити дані в об'єкт вигляду: ключ - обсяг RAM, значення - кількість телефонів з цим обсягом RAM).

const phones = [
  {
    id: 1,
    brand: 'Apple',
    model: 'iPhone 14',
    color: 'black',
    price: 1200,
    RAM: '6GB',
  },
  {
    id: 2,
    brand: 'Samsung',
    model: 'Galaxy S23',
    color: 'white',
    price: 1000,
    RAM: '8GB',
  },
  {
    id: 3,
    brand: 'Xiaomi',
    model: 'Mi 12',
    color: 'blue',
    price: 650,
    RAM: '6GB',
  },
  {
    id: 4,
    brand: 'Google',
    model: 'Pixel 7',
    color: 'green',
    price: 900,
    RAM: '12GB',
  },
]

let phoneshtml = ''
let phonesTotal = 0
let phonesCount = {}

for (const phone of phones) {
  phoneshtml += `
<div style="background: #f5f5f5; margin:5px; padding:10px">
<strong>${phone.brand} ${phone.model}</strong><br>
 ${phone.color}  ${phone.price} ${phone.RAM}</p>
</div>
`
  phonesTotal += phone.price

  phonesCount[phone.RAM] = (phone[phone.RAM] || 0) + 1
}

document.body.insertAdjacentHTML('beforeend', phoneshtml)
console.log(phonesTotal)
console.log(phonesCount)

// Методи перебору масивів (forEach, filter, map, findIndex, *some, *every).
// 8 Отримати новий масив із заданого, який міститиме лише ненульові числа (-1, 5, 0, 9, -10 => -1, 5, 9, -10). // filter

const arr8 = [-1, 5, 0, 9, -10]

let arrforEach = []
arr8.forEach((item) => {
  if (item !== 0) {
    arrforEach.push(item)
  }
})
console.log('forEach:', arrforEach)

let arrFilter = arr8.filter((item) => item !== 0)
console.log('filter:', arrFilter)

const arrMap = arr8.map((item) => (item !== 0 ? item : null)).filter(Boolean)
console.log('map:', arrMap)

const arrfindIndex = []
let ind = arr8.findIndex((item) => item !== 0)
while (ind !== -1) {
  arrfindIndex.push(arr8[ind])
  ind = arr8.findIndex((item, i) => i > ind && item !== 0)
}
console.log('findIndex:', arrfindIndex)

const arrSome = []
arr8.some((item) => {
  if (item !== 0) arrSome.push(item)
  return false
})
console.log('some:', arrSome)

const arrEvery = []
arr8.every((item) => {
  if (item !== 0) {
    arrEvery.push(item)
    return true
  }
})
console.log('every:', arrEvery)

// 9 Отримати новий масив їх заданого, який міститиме всі елементи вихідного, поділені на 100 (99, 5, 0, 9, 30 => 0.99, 0.05, 0, 0.09, 0.3). // map

const arr9 = [99, 5, 0, 9, 30]
//const arrDel = []
const arrDel = arr9.map((item) => (item /= 100))
console.log('New array:', arrDel)

// 10 Вивести елементи масиву, зведені у куб. // forEach
const arr10 = [99, 5, 0, 9, 30]
const arrCub = []
arr10.forEach((item) => {
  arrCub.push(Math.abs(item ** 3))
})
console.log('forEach:', arrCub)

// 11 Визначити індекс елемента, квадрат якого дорівнює 100, і видалити його, або видати діагностичне повідомлення, якщо такого елементу не існує. // findIndex
const arr11 = [99, 5, 0, 9, 10]
// const arrDel100 = []
let ind100 = arr11.findIndex((item) => Math.abs(item ** 2) == 100)
if (ind100 !== -1) {
  arr11.splice(ind100, 1)
  console.log('arr11:', arr11)
} else {
  console.log('Елемента не існує')
}

// 12 *Перевірити, чи всі елементи масиву є парними числами (* або простими числами). // every
const arr12 = [100, 10, 0, 20, 30]

const isArr12 = arr12.every((item) => item % 2 == 0)
if (isArr12) {
  console.log('Усі елементи масиву парні')
} else {
  console.log(' Не всі елементи масиву парні')
}

console.log('Масив:', arr12)

// 13 *Перевірити, чи є у масиві бодай один від'ємний елемент. // some

const arr13 = [100, 10, 0, 20, 30]

const isArr13 = arr13.some((item) => item < 0)
if (isArr13) {
  console.log("Масив має від'ємний елемент")
} else {
  console.log("Масив не має від'ємний елемент")
}

console.log('Масив:', arr13)
