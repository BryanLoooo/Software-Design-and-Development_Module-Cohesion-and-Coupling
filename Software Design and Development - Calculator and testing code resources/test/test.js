const scripts = require('../src/script.js');
const assert = require('assert');

describe("set of tests for scientific calculator", function () {
    
    describe("Test 1: Test cosine function", function () {
        const form = {
            display: {
                value: '0.5'
            }
        };
        it("should be able to calculate the cos function", function () {
            scripts.cos(form);
            assert.equal(form.display.value.toFixed(2), 0.88, 'cos failed');
        });
    });

    describe("Test 2: Test sine function", function () {
        const form = {
            display: {
                value: '0.8'
            }
        };

        it("should be able to calculate the sine of the input", function () {
            scripts.sin(form);
            assert.equal(form.display.value.toFixed(2), 0.72, 'sin failed');
        });
    });

    describe("Test 3: Test tangent function with a positive value", function () {

        const form = {
            display: {
                value: '0.9'
            }
        };
        it("should be able to calculate the tangent of the input", function () {
            scripts.tan(form);
            assert.equal(form.display.value.toFixed(2), 1.26, 'tan failed');
        });
    });

    describe("Test 4: Test tangent function with a negative value", function () {

        const form = {
            display: {
                value: '-0.9'
            }
        };
        it("should be able to calculate the tangent of the input", function () {
            scripts.tan(form);
            assert.equal(form.display.value.toFixed(2), -1.26, 'tan failed');
        });
    });


    describe("Test 5: Test square root function", function () {

        const form = {
            display: {
                value: '16'
            }
        };
        it("should be able to calculate the square root of the input", function () {
            scripts.sqrt(form);
            assert.equal(form.display.value, 4, 'sqrt failed');
        });
    });

    describe("Test 6: Test ln function", function () {

        const form = {
            display: {
                value: '2.718'
            }
        };
        it("should be able to calculate the ln of the input", function () {
            scripts.ln(form);
            assert.equal(form.display.value.toFixed(2), 1.00, 'ln failed');
        });
    });

    describe("Test 7: Test the exp function", function () {

        const form = {
            display: {
                value: '2'
            }
        };
        it("should be able to calculate the exp of the input", function () {
            scripts.exp(form);
            assert.equal(form.display.value.toFixed(2), 7.39, 'exp failed');
        });
    });

    describe("Test 8: Test the square form function with a positive value", function () {

        const form = {
            display: {
                value: '3'
            }
        };
        it("should be able to calculate the square form from the input", function () {
            scripts.square(form);
            assert.equal(form.display.value, 9, 'square failed');
        });
    });

    describe("Test 9: Test the square form function with a negative value", function () {

        const form = {
            display: {
                value: '-3'
            }
        };
        it("should be able to calculate the square form from the input", function () {
            scripts.square(form);
            assert.equal(form.display.value, 9, 'square failed');
        });
    });
});