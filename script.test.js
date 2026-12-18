const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { Book, EBook } = require('./scripts');

describe('Класс Book', () => {
    it('сохраняет название и автора при создании', () => {
        const book = new Book('1984', 'Джордж Оруэлл');
        assert.equal(book.title, '1984');
        assert.equal(book.author, 'Джордж Оруэлл');
    });

    it('возвращает корректную строку в методе getInfo()', () => {
        const book = new Book('1984', 'Джордж Оруэлл');
        assert.equal(book.getInfo(), 'Название книги: 1984; автор: Джордж Оруэлл');
    });

    it('изменяет название книги через changeTitle()', () => {
        const book = new Book('1984', 'Джордж Оруэлл');
        book.changeTitle('Скотный двор');
        assert.equal(book.title, 'Скотный двор');
        assert.equal(book.getInfo(), 'Название книги: Скотный двор; автор: Джордж Оруэлл');
    });
});

describe('Класс EBook', () => {
    it('наследуется от Book и сохраняет все свойства, включая format', () => {
        const ebook = new EBook('Дюна', 'Фрэнк Герберт', 'epub');
        assert.ok(ebook instanceof Book);
        assert.equal(ebook.title, 'Дюна');
        assert.equal(ebook.author, 'Фрэнк Герберт');
        assert.equal(ebook.format, 'epub');
    });

    it('возвращает имя файла с расширением через getFileName()', () => {
        const ebook = new EBook('Дюна', 'Фрэнк Герберт', 'epub');
        assert.equal(ebook.getFileName(), 'Дюна.epub');
    });

    it('корректно работает с унаследованными методами getInfo() и changeTitle()', () => {
        const ebook = new EBook('Дюна', 'Фрэнк Герберт', 'pdf');
        assert.equal(ebook.getInfo(), 'Название книги: Дюна; автор: Фрэнк Герберт');

        ebook.changeTitle('Мессия Дюны');
        assert.equal(ebook.getFileName(), 'Мессия Дюны.pdf');
    });
});
