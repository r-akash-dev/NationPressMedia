import { faker } from '@faker-js/faker';

// Define the type for a book
export interface Book {
  Title: string;
  Author: string;
  Genre: string;
  PublishedYear: number;
  ISBN: string;
}

export function generateFakeBooks(count: number = 10000): Book[] {
  const books: Book[] = [];

  for (let i = 0; i < count; i++) {
    books.push({
      Title: faker.lorem.words(3),
      Author: faker.person.fullName(),
      Genre: faker.music.genre(),
      PublishedYear: faker.date.past({ years: 100 }).getFullYear(),
      ISBN: faker.string.numeric(13),
    });
  }

  return books;
}
