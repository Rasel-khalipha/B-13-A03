/*function signature/sample */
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

const array = gonoVote(["ha", "na", "ha", "na"]);
const array1 = gonoVote(["ha", "na", "na"]);
const array2 = gonoVote(["ha", "ha", "ha", "na"]);
const array3 = gonoVote("ha, na");
const array4 = gonoVote(12345);

console.log(array);
console.log(array1);
console.log(array2);
console.log(array3);
console.log(array4);
