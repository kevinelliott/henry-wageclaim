import Link from 'next/link'

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-xl w-full bg-white rounded-xl shadow-md p-10 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl">✓</span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">
          Your 3 documents are being generated and will be emailed to you within the next few minutes.
          Check your inbox (and spam folder just in case).
        </p>

        <div className="bg-gray-50 rounded-lg p-6 text-left mb-8">
          <h3 className="font-bold text-[#1e3a5f] mb-4">You&apos;ll receive:</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[#f59e0b] rounded-full text-[#1e3a5f] font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
              <div>
                <div className="font-semibold text-gray-800">Employer Demand Letter</div>
                <div className="text-sm text-gray-500">Formal demand citing FLSA violations with your specific dollar amounts</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[#f59e0b] rounded-full text-[#1e3a5f] font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
              <div>
                <div className="font-semibold text-gray-800">DOL Complaint Template</div>
                <div className="text-sm text-gray-500">Pre-filled Wage and Hour Division complaint for federal filing</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[#f59e0b] rounded-full text-[#1e3a5f] font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
              <div>
                <div className="font-semibold text-gray-800">State Agency Complaint Template</div>
                <div className="text-sm text-gray-500">State-specific complaint form content for your state&apos;s wage agency</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-left">
          <h4 className="font-bold text-amber-800 mb-2">Next Steps</h4>
          <ol className="text-sm text-amber-900 space-y-1 list-decimal list-inside">
            <li>Review your documents carefully when they arrive</li>
            <li>Send the demand letter to your employer via certified mail</li>
            <li>File the DOL complaint online at dol.gov/agencies/whd</li>
            <li>File the state complaint with your state agency</li>
            <li>Consider consulting an employment attorney</li>
          </ol>
        </div>

        <div className="flex gap-4 justify-center">
          <Link href="/calculator" className="text-[#1e3a5f] underline text-sm">
            Run Another Calculation
          </Link>
          <Link href="/laws" className="text-[#1e3a5f] underline text-sm">
            Check State Laws
          </Link>
        </div>
      </div>
    </div>
  )
}
