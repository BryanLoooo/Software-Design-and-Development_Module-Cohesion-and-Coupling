function addChar(input, character) {
	if(input.value == null || input.value == "0")
		input.value = character
	else
		input.value += character
}

function cos(form) {
	form.display.value = Math.cos(form.display.value);
}

function sin(form) {
	form.display.value = Math.sin(form.display.value);
}

function tan(form) {
	form.display.value = Math.tan(form.display.value);
}

function sqrt(form) {
	form.display.value = Math.sqrt(form.display.value);
}

function ln(form) {
	form.display.value = Math.log(form.display.value);
}

function exp(form) {
	form.display.value = Math.exp(form.display.value);
}

function deleteChar(input) {
	input.value = input.value.substring(0, input.value.length - 1)
}
var val = 0.0;
function percent(input) {
  val = input.value;
  input.value = input.value + "%";
}

function changeSign(input) {
	if(input.value.substring(0, 1) == "-")
		input.value = input.value.substring(1, input.value.length)
	else
		input.value = "-" + input.value
}

function compute(form) {
  //if (val !== 0.0) {
   // var percent = form.display.value;  
   // percent = pcent.substring(percent.indexOf("%")+1);
   // form.display.value = parseFloat(percent)/100 * val;
    //val = 0.0;
 // } else 
    form.display.value = eval(form.display.value);
  }


function square(form) {
	form.display.value = eval(form.display.value) * eval(form.display.value)
}

function checkNum(str) {
	for (var i = 0; i < str.length; i++) {
		var ch = str.charAt(i);
		if (ch < "0" || ch > "9") {
			if (ch != "/" && ch != "*" && ch != "+" && ch != "-" && ch != "."
				&& ch != "(" && ch!= ")" && ch != "%") {
				alert("invalid entry!")
				return false
				}
			}
		}
		return true
}

//this is the start of the tests
const assert = require('assert');

// Test addChar function
function unittests() {
		const addcharinput = { 
			value: '123' 
		};
		
		addChar(addcharinput, '4');
		assert.strictEqual(input.value, '1234', 'addChar failed');

		const cosform = { 
			display: { 
				value: '0.5' } 
		};
		
		cos(cosform);
		assert.strictEqual(form.display.value, Math.cos(0.5).toString(), 'cos failed');

		const sineform = { 
			display: { 
				value: '0.8' 
			} 
		};

		sin(sineform);
		assert.strictEqual(form.display.value, Math.sin(0.8).toString(), 'sin failed');

		const tangentform = { 
			display: { 
				value: '0.9' 
			} 
		};

		tan(tangentform);
		assert.strictEqual(form.display.value, Math.tan(0.9).toString(), 'tan failed');

		const squarerootform = { 
			display: { 
				value: '16' 
			} 
		};

		sqrt(squarerootform);
		assert.strictEqual(form.display.value, Math.sqrt(16).toString(), 'sqrt failed');

		const lnform = { 
			display: { 
				value: '2.718' 
			} 
		};

		ln(lnform);
		assert.strictEqual(form.display.value, Math.log(2.718).toString(), 'ln failed');

		const expform = { 
			display: { 
				value: '2' 
			} 
		};

		exp(expform);
		assert.strictEqual(form.display.value, Math.exp(2).toString(), 'exp failed');

		const deletecharinput = { 
			value: '1234' 
		};

		deleteChar(deletecharinput);
		assert.strictEqual(input.value, '123', 'deleteChar failed');

		const precentinput = { 
			value: '50' 
		};
		
		percent(precentinput);
		assert.strictEqual(input.value, '50%', 'percent failed');

		const changesigninput = { 
			value: '5' 
		};

		changeSign(changesigninput);
		assert.strictEqual(input.value, '-5', 'changeSign failed');

		const computeform = { 
			display: { 
				value: '2+2' 
			} 
		};

		compute(computeform);
		assert.strictEqual(form.display.value, '4', 'compute failed');

		const squareform = { 
			display: { 
				value: '3' 
			} 
		};
		
		square(squareform);
		assert.strictEqual(form.display.value, '9', 'square failed');

		assert.ok(checkNum('123'), 'checkNum failed for valid input');
		assert.ok(!checkNum('abc'), 'checkNum failed for invalid input');
}
  