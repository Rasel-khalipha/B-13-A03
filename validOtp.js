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

const otpStr = validOtp("ph-10985");
const otpStr1 = validOtp("ph-1234");
const otpStr2 = validOtp("abc-12345");
const otpStr3 = validOtp(["ph-10985"]);
const otpStr4 = validOtp(12345678);

console.log(otpStr);
console.log(otpStr1);
console.log(otpStr2);
console.log(otpStr3);
console.log(otpStr4);
