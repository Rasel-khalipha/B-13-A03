/*function signature/sample */
function analyzeText(str) {
	if (typeof str !== "string" || str.trim().length === 0) {
		return "Invalid";
	} else {
		const tokenCount = str.split(" ").join("").length;

		const words = str.split(" ");
		let longWord = "";

		for (let i = 0; i < words.length; i++) {
			if (words[i].length > longWord.length) {
				longWord = words[i];
			}
		}

		return { longwords: longWord, token: tokenCount };
	}
}

const sentence = analyzeText("I am a little honest person");
const sentence1 = analyzeText("Hello world");
const sentence2 = analyzeText("Keep coding keep shining");
const sentence3 = analyzeText(12345);
const sentence4 = analyzeText("Programming is fun");
const sentence5 = analyzeText("A quick brown fox");
const sentence6 = analyzeText(" ");

console.log(sentence);
console.log(sentence1);
console.log(sentence2);
console.log(sentence3);
console.log(sentence4);
console.log(sentence5);
console.log(sentence6);
