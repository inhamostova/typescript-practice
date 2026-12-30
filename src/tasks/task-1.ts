// function addNums(num1:number, num2:number):number {
//     return num1 + num2;
// }

// console.log(addNums(5, 7));

// export { addNums }

// Задача 1: Уявімо, що у вас є форма редагування профілю користувача.
// Користувач може вибирати, які поля він хоче оновити.Створіть тип для такої форми на основі існуючого типу User.

// type User = {
//     name: string,
//     age: number,
//     country: string,
// }

// export function updateUser(user: User, data: Partial<User>): User {
//     return { ...user, ...data };
// }

//   Задача 2: У вас є конфігураційний об'єкт з декількома полями.
// Створіть функцію, яка приймає часткові налаштування та повертає повний конфігураційний об'єкт.

// type Config = {
//     time: number,
//     retry: boolean,
//     name: string,
// }

// export function getConfig(obj: Partial<Config>): Config {
//     const config: Config = {
//         time: 3000,
//         retry: true,
//         name: 'configName'
//     }
//     return {...config,...obj}
// }

// Задача 1: Ви розробляєте функцію, яка приймає масив чисел і повертає його ж,
//   але ви хочете гарантувати, що функція не змінює вхідний масив.

// export function getArray(arr: ReadonlyArray<number>): number[] {
//     return [...arr];
// }

// // Задача 2: Створіть об'єкт конфігурації, який не можна змінювати після його створення.

// type Config = {
//     time: number,
//     retry: boolean,
//     name: string,
// }

//     const config: Readonly<Config> = {
//         time: 3000,
//         retry: true,
//         name: 'configName'
//     }

// Задача 1: У вас є об'єкт користувача і вам потрібно створити функцію, яка повертає лише ім'я та електронну пошту користувача.

// type User = {
//     name: string,
//     age: number,
//     email: string,
// }

// export const user = {
//         name: 'Bob',
//     age: 25,
//     email: 'bob@mail.com',
// }

// export function getNameAndEmail(user: User): Pick<User, 'name' | 'email'> {
//     return {
//         name: user.name,
//         email: user.email,
//     }
// }

// // Задача 2: Ви хочете зберегти тільки певні поля з API-відповіді для відображення в UI.

// type Good = {
//         name: string,
//     quantity: number,
//     location: {
//         country: string,
//         city: string
//     },
//     price: number,
//     isInStore: boolean,
// }

// export const resp: Good = {
//     name: 'mfcdksms',
//     quantity: 123,
//     location: {
//         country: 'Ukraine',
//         city: 'Kyiv'
//     },
//     price: 3500,
//     isInStore: true,
// }

// export function getGood(resp: Good): Pick<Good, 'name' | 'price'> {
//     const { name, price } = resp;
// return {name, price}
// }

// Задача 1: Ви хочете створити об'єкт, який мапить імена користувачів до їх віку.

// const obj: Record<string, number> = {
//     Bob: 25,
//     Alice: 30,
//     Marta: 17
// }

// Задача 2: Мапа з іменами місяців до кількості днів у них.

// enum Months {
//     jan = 'January',
//     feb = 'February',
//     mar = 'March',
//     apr = 'April',
//     may = 'May',
// }

// export const months: Record<Months, number> = {
//     [Months.jan]: 31,
//     [Months.feb]: 28,
//     [Months.mar]: 31,
//     [Months.apr]: 30,
//     [Months.may]: 31,
// }

// Задача 1: У вас є тип користувача, але ви хочете створити новий тип без поля пароля для відправлення даних на клієнтську сторону.

// type User = {
//     name: string,
//     age: number,
//     email: string,
//     password: string,
// }

// const user: Omit<User, 'password'> = {
//     name: 'Bob',
//     age: 25,
//     email: 'bob@mail.com'
// }

//Задача 2: Ви хочете створити новий тип на основі API-відповіді, але без дати створення.

type User = {
    name: string,
    age: number,
    email: string,
    password: string,
    createdAt: Date,
}

const resp: Omit<User, 'createdAt' | 'password'> = {
        name: 'Bob',
    age: 25,
    email: 'bob@mail.com',
}