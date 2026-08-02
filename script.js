function processOrders(orders) {
    let totalRevenue = 0;
    let successfulOrders = 0;
    let processedOrders = 0;
    let skippedInRow = 0;
    let stockFailures = 0;
    let message = "Processing completed";

    for (let i = 0; i < orders.length; i++) {
        let order = orders[i];

        if (
            order.status === "cancelled" ||
            order.status === "invalid" ||
            !order.stockAvailable
        ) {
            skippedInRow++;

            if (!order.stockAvailable) {
                stockFailures++;
            }

            if (skippedInRow === 3 || stockFailures === 3) {
                message = "System stopped due to critical failure";
                break;
            }

            continue;
        }

        totalRevenue += order.amount;
        successfulOrders++;
        processedOrders++;
        skippedInRow = 0;
    }

    return {
        totalRevenue,
        successfulOrders,
        processedOrders,
        message
    };
}

function isSorted(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }

    return true;
}

function greaterThan(arr, value) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > value) {
            result.push(arr[i]);
        }
    }

    return result;
}

let orders = [
    { id: 101, status: "valid", stockAvailable: true, amount: 250 },
    { id: 102, status: "cancelled", stockAvailable: true, amount: 100 },
    { id: 103, status: "valid", stockAvailable: false, amount: 300 },
    { id: 104, status: "invalid", stockAvailable: true, amount: 180 },
    { id: 105, status: "valid", stockAvailable: true, amount: 500 },
    { id: 106, status: "valid", stockAvailable: true, amount: 150 }
];

let result = processOrders(orders);

console.log("Order Processing Result:");
console.log(result);

let numbers1 = [2, 4, 6, 8, 10];
let numbers2 = [1, 5, 3, 7, 9];

console.log("\nCheck if arrays are sorted:");
console.log(isSorted(numbers1));
console.log(isSorted(numbers2));

let values = [12, 5, 19, 8, 25, 3, 17];

console.log("\nNumbers greater than 10:");
console.log(greaterThan(values, 10));