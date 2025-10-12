import { expect } from 'chai';
import { Validation } from '../src/validation'; // Шлях до вашого файлу

describe('Validation Class', () => {
    describe('validateBookForm', () => {
        it('should return valid for correct book data', () => {
            const result = Validation.validateBookForm('Test Book', 'Test Author', '2020');
            expect(result.isValid).to.be.true;
        });

        it('should return invalid if title is empty', () => {
            const result = Validation.validateBookForm('', 'Test Author', '2020');
            expect(result.isValid).to.be.false;
            expect(result.errors.title).to.equal("Назва книги обов'язкова");
        });

        it('should return invalid for non-numeric year', () => {
            const result = Validation.validateBookForm('Test Book', 'Test Author', 'abc');
            expect(result.isValid).to.be.false;
            expect(result.errors.year).to.equal('Рік має містити тільки цифри');
        });
    });

    describe('validateUserForm', () => {
        it('should return valid for correct user data', () => {
            const result = Validation.validateUserForm('123', 'John Doe');
            expect(result.isValid).to.be.true;
        });

        it('should return invalid for non-numeric ID', () => {
            const result = Validation.validateUserForm('abc', 'John Doe');
            expect(result.isValid).to.be.false;
            expect(result.errors.id).to.equal('ID має містити тільки цифри');
        });
    });
});
