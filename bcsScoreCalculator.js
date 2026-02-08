function finalScore(omr) {
	const right = omr.right;
	const wrong = omr.wrong;
	const skip = omr.skip;

	let totalQuestion = right + wrong + skip;

	if (totalQuestion !== 100) {
		return "Invalid";
	} else {
		const totalScore = right * 1 + wrong * -0.5 + skip * 0;
		const rounded = Math.round(totalScore);
		return rounded;
	}
}

let total = finalScore({ right: 67, wrong: 23, skip: 10 });
let total1 = finalScore({ right: 80, wrong: 25, skip: 0 });
let total2 = finalScore({ right: 50, wrong: 10, skip: 40 });
let total3 = finalScore({ right: 30, wrong: 30, skip: 40 });
let total4 = finalScore("!@#");
let total5 = finalScore(["Raj"]);

console.log(total);
console.log(total1);
console.log(total2);
console.log(total3);
console.log(total4);
console.log(total5);
