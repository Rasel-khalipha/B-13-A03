// Problem-01: New Price for Eid Sale
// ⚠️ Function Name Must be newPrice()
// আসন্ন ইদ উপলক্ষে তুমি তোমার দোকানের প্রোডাক্টে ডিসকাউণ্ট দিতে চাচ্ছ। কিন্তু প্রতিটা প্রোডাক্টের নতুন দাম আলাদা আলাদা হিসাব করতে গেলে ঝামেলা। তাই তুমি একটা ফাংশন বানাতে চাও, যা মূল দাম এবং ডিসকাউন্ট% নিলে নতুন দাম বের করে দেবে।

function newPrice(currentPrice, discount) {
	if (
		typeof currentPrice !== "number" ||
		isNaN(currentPrice) ||
		typeof discount !== "number" ||
		isNaN(discount) ||
		discount > 100 ||
		discount <= 0
	) {
		return "invalid";
	} else {
		const discountPrice = (currentPrice * discount) / 100;

		const totalPrice = currentPrice - discountPrice;
		const newPrice = totalPrice.toFixed(3);
		return newPrice;
	}
}

const totalCost = newPrice(1500, 20);
const totalCost1 = newPrice(2000, 15);
const totalCost2 = newPrice(1200, 7);
const totalCost3 = newPrice("1500", 10);
const totalCost4 = newPrice(2000, 17.17);
const totalCost5 = newPrice(500, "5");

console.log(
	totalCost,
	totalCost1,
	totalCost2,
	totalCost3,
	totalCost4,
	totalCost5,
);
