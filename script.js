function calculate() {
    let cost = parseFloat(document.getElementById("cost").value);
    let qty = parseFloat(document.getElementById("qty").value);
    let margin = parseFloat(document.getElementById("margin").value);
    let discount = parseFloat(document.getElementById("discount").value);
    let tax = parseFloat(document.getElementById("tax").value);

    let base = cost * qty;
    let profit = base * (margin / 100);
    let subtotal = base + profit;
    let discounted = subtotal * (1 - discount / 100);
    let total = discounted * (1 + tax / 100);

    document.getElementById("output").innerHTML = `
        <b>Total Price:</b> ₹${total.toFixed(2)}<br><br>
        <b>Breakdown</b><br>
        Base Amount: ₹${base.toFixed(2)}<br>
        Profit: ₹${profit.toFixed(2)}<br>
        After Discount: ₹${discounted.toFixed(2)}<br>
        Tax Applied: ${tax}%<br>
    `;
}

function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFont("Helvetica", "normal");

    doc.text("Invoice Summary", 20, 20);

    let cost = document.getElementById("cost").value;
    let qty = document.getElementById("qty").value;
    let margin = document.getElementById("margin").value;
    let discount = document.getElementById("discount").value;
    let tax = document.getElementById("tax").value;
    let output = document.getElementById("output").innerText;

    doc.text(output, 20, 40);

    doc.save("invoice.pdf");
}
