const assert = require('assert');

describe("Set of tests for Scientific Calculator", function(){

        describe("test add character", function(){

            const addcharinput = { 
                value: '123' 
            };
            it("should be able to add characters", function(){
                addChar(addcharinput, '4');
                assert.strictEqual(input.value, '1234', 'addChar failed');
            });
        });

        describe("Test COS function", function(){
            const cosform = { 
                display: { 
                    value: '0.5' } 
            };
            
            it("should be able to calculate the cosine of the input", function(){
                cos(cosform);
                assert.strictEqual(form.display.value, Math.cos(0.5).toString(), 'cos failed');
            });
        });
    //         const sineform = { 
    //             display: { 
    //                 value: '0.8' 
    //             } 
    //         };

    //         sin(sineform);
    //         assert.strictEqual(form.display.value, Math.sin(0.8).toString(), 'sin failed');

    //         const tangentform = { 
    //             display: { 
    //                 value: '0.9' 
    //             } 
    //         };

    //         tan(tangentform);
    //         assert.strictEqual(form.display.value, Math.tan(0.9).toString(), 'tan failed');

    //         const squarerootform = { 
    //             display: { 
    //                 value: '16' 
    //             } 
    //         };

    //         sqrt(squarerootform);
    //         assert.strictEqual(form.display.value, Math.sqrt(16).toString(), 'sqrt failed');

    //         const lnform = { 
    //             display: { 
    //                 value: '2.718' 
    //             } 
    //         };

    //         ln(lnform);
    //         assert.strictEqual(form.display.value, Math.log(2.718).toString(), 'ln failed');

    //         const expform = { 
    //             display: { 
    //                 value: '2' 
    //             } 
    //         };

    //         exp(expform);
    //         assert.strictEqual(form.display.value, Math.exp(2).toString(), 'exp failed');

    //         const deletecharinput = { 
    //             value: '1234' 
    //         };

    //         deleteChar(deletecharinput);
    //         assert.strictEqual(input.value, '123', 'deleteChar failed');

    //         const precentinput = { 
    //             value: '50' 
    //         };
            
    //         percent(precentinput);
    //         assert.strictEqual(input.value, '50%', 'percent failed');

    //         const changesigninput = { 
    //             value: '5' 
    //         };

    //         changeSign(changesigninput);
    //         assert.strictEqual(input.value, '-5', 'changeSign failed');

    //         const computeform = { 
    //             display: { 
    //                 value: '2+2' 
    //             } 
    //         };

    //         compute(computeform);
    //         assert.strictEqual(form.display.value, '4', 'compute failed');

    //         const squareform = { 
    //             display: { 
    //                 value: '3' 
    //             } 
    //         };
            
    //         square(squareform);
    //         assert.strictEqual(form.display.value, '9', 'square failed');

    //         assert.ok(checkNum('123'), 'checkNum failed for valid input');
    //         assert.ok(!checkNum('abc'), 'checkNum failed for invalid input');
    // }
});