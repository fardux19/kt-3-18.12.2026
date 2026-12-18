
const assert = require('assert');
const { Book, EBook } = require('./script');

const book = new Book('Гарри Поттер', 'Джоан Роулинг');

assert.strictEqual(book.title, 'Гарри Поттер');
assert.strictEqual(book.author, 'Джоан Роулинг');
assert.strictEqual(book.getInfo(), 'Гарри Поттер — Джоан Роулинг');

book.changeTitle('Новая книга');

assert.strictEqual(book.title, 'Новая книга');

const ebook = new EBook('Гарри Поттер', 'Джоан Роулинг', 'pdf');

assert.strictEqual(ebook.title, 'Гарри Поттер');
assert.strictEqual(ebook.author, 'Джоан Роулинг');
assert.strictEqual(ebook.format, 'pdf');
assert.strictEqual(ebook.getFileName(), 'Гарри Поттер.pdf');

console.log('Все тесты пройдены!');
