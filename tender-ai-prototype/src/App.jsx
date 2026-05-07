export default function CRPFTenderAIPrototype() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-900">
          AI-Based Tender Evaluation System
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Upload Tender Document</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
              <p className="text-gray-500">Upload Tender PDF / Scanned Document</p>
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl">
                Choose File
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Upload Bidder Documents</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
              <p className="text-gray-500">Upload Bidder PDFs / Images / Certificates</p>
              <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded-xl">
                Upload Documents
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Extracted Tender Criteria</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-xl p-4">
              <h3 className="font-bold text-lg">Financial Criteria</h3>
              <p>Minimum Annual Turnover ≥ ₹5 Crore</p>
            </div>

            <div className="border rounded-xl p-4">
              <h3 className="font-bold text-lg">Compliance Criteria</h3>
              <p>Valid GST Registration Required</p>
            </div>

            <div className="border rounded-xl p-4">
              <h3 className="font-bold text-lg">Certification Criteria</h3>
              <p>ISO 9001 Certification Mandatory</p>
            </div>

            <div className="border rounded-xl p-4">
              <h3 className="font-bold text-lg">Experience Criteria</h3>
              <p>Minimum 3 Similar Projects Completed</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Bidder Evaluation Results</h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200 text-left">
                  <th className="p-3">Bidder</th>
                  <th className="p-3">Turnover</th>
                  <th className="p-3">GST</th>
                  <th className="p-3">ISO 9001</th>
                  <th className="p-3">Projects</th>
                  <th className="p-3">Final Status</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="p-3">Bidder A</td>
                  <td className="p-3 text-green-600 font-semibold">Eligible</td>
                  <td className="p-3 text-green-600 font-semibold">Eligible</td>
                  <td className="p-3 text-green-600 font-semibold">Eligible</td>
                  <td className="p-3 text-green-600 font-semibold">Eligible</td>
                  <td className="p-3 text-green-700 font-bold">Eligible</td>
                </tr>

                <tr>
                  <td className="p-3">Bidder B</td>
                  <td className="p-3 text-yellow-600 font-semibold">Manual Review</td>
                  <td className="p-3 text-green-600 font-semibold">Eligible</td>
                  <td className="p-3 text-green-600 font-semibold">Eligible</td>
                  <td className="p-3 text-green-600 font-semibold">Eligible</td>
                  <td className="p-3 text-yellow-700 font-bold">Needs Review</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Explainable AI Output</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-green-500 bg-green-50 p-4 rounded-lg">
              <p>
                <strong>Bidder A:</strong> Eligible because annual turnover ₹6.2 Crore was extracted from audited balance sheet and GST + ISO certificates were verified successfully.
              </p>
            </div>

            <div className="border-l-4 border-yellow-500 bg-yellow-50 p-4 rounded-lg">
              <p>
                <strong>Bidder B:</strong> Manual Review required because turnover document scan quality was poor and OCR confidence score was below threshold.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}