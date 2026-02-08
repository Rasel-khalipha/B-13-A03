//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
	if (
		typeof currentPrice !== "number" ||
		isNaN(currentPrice) ||
		typeof discount !== "number" ||
		isNaN(discount) ||
		discount > 100 ||
		discount < 0
	) {
		return "Invalid";
	} else {
		const discountPrice = (currentPrice * discount) / 100;

		const totalPrice = currentPrice - discountPrice;
		const newPrice = totalPrice.toFixed(3);
		return newPrice;
	}
}

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
	if (
		typeof otp === "number" ||
		typeof otp === "array" ||
		typeof otp === "object"
	) {
		return "Invalid";
	} else if (otp.length === 8 && otp.startsWith("ph-")) {
		return true;
	} else {
		return false;
	}
}

//Problem-03: BCS Final Score Calculator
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

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
	let haCount = 0;
	let naCount = 0;

	for (let i = 0; i < array.length; i++) {
		if (array[i] === "ha") {
			haCount++;
		} else if (array[i] === "na") {
			naCount++;
		}
	}
	if (!Array.isArray(array)) {
		return "Invalid";
	} else if (haCount > naCount) {
		return true;
	} else if (haCount === naCount) {
		return "equal";
	} else {
		return false;
	}
}

//Problem-05: Text Analyzer for an AI Company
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
