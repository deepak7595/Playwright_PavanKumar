import fs from "fs";
import PDFDocument from "pdfkit";
import { ChartJSNodeCanvas } from "chartjs-node-canvas";

// Loan details
const loanAmount = 100000;
const processingFee = 14638;
const tenureMonths = 12;
const emi = 11678;

const totalRepayment = emi * tenureMonths;
const totalInterestAndFees = totalRepayment - loanAmount + processingFee;

// Function to generate pie chart
async function generateChart(): Promise<Buffer> {
  const chartJSNodeCanvas = new ChartJSNodeCanvas({ width: 400, height: 400 });
  const configuration = {
    type: "pie" as const,
    data: {
      labels: ["Principal", "Interest + Fees"],
      datasets: [
        {
          data: [loanAmount, totalInterestAndFees],
          backgroundColor: ["#4CAF50", "#F44336"],
        },
      ],
    },
  };
  return chartJSNodeCanvas.renderToBuffer(configuration);
}

async function createPDF() {
  const doc = new PDFDocument();
  const pdfPath = "Loan_Report.pdf";
  doc.pipe(fs.createWriteStream(pdfPath));

  doc.fontSize(18).text("Loan Summary Report", { align: "center" });
  doc.moveDown();

  doc.fontSize(12).text(`Loan Amount: ₹${loanAmount.toLocaleString()}`);
  doc.text(`Processing Fee: ₹${processingFee.toLocaleString()}`);
  doc.text(`Tenure: ${tenureMonths} months`);
  doc.text(`EMI: ₹${emi.toLocaleString()} per month`);
  doc.text(`Total Repayment: ₹${totalRepayment.toLocaleString()}`);
  doc.text(`Total Interest + Fees: ₹${totalInterestAndFees.toLocaleString()}`);
  doc.moveDown();

  doc.text("EMI Schedule:");
  for (let i = 1; i <= tenureMonths; i++) {
    doc.text(`Month ${i}: ₹${emi.toLocaleString()}`);
  }

  doc.addPage().fontSize(16).text("Principal vs Interest + Fees", { align: "center" });
  const chartImage = await generateChart();
  doc.image(chartImage, {
    fit: [400, 400],
    align: "center",
    valign: "center",
  });

  doc.end();
  console.log(`PDF generated: ${pdfPath}`);
}

createPDF();