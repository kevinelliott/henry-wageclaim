import Link from 'next/link'

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-xl w-full bg-white rounded-xl shadow-sm border border-gray-200 p-10 text-center">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl text-green-600">✓</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">
          Your 3 documents are ready. View them below or check your email for a copy.
        </p>

        <div className="bg-gray-50 rounded-lg p-6 text-left mb-8">
          <h3 className="font-bold text-gray-900 mb-4">You received:</h3>
          <div className="space-y-3">
            {[
              { title: 'Employer Demand Letter', desc: 'Formal demand citing FLSA violations with your specific dollar amounts' },
              { title: 'DOL Complaint Template', desc: 'Pre-filled Wage and Hour Division complaint for federal filing' },
              { title: 'State Agency Complaint Template', desc: "State-specific complaint form content for your state's wage agency" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 bg-indigo-600 rounded-full text-white font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                <div>
                  <div className="font-semibold text-gray-800">{item.title}</div>
                  <div className="text-sm text-gray-500">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-left">
          <h4 className="font-bold text-amber-800 mb-2">Next Steps</h4>
          <ol className="text-sm text-amber-900 space-y-1 list-decimal list-inside">
            <li>Review your documents carefully</li>
            <li>Send the demand letter to your employer via certified mail</li>
            <li>File the DOL complaint online at dol.gov/agencies/whd</li>
            <li>File the state complaint with your state agency</li>
            <li>Consider consulting an employment attorney</li>
          </ol>
        </div>

        <div className="flex gap-4 justify-center">
          <Link href="/calculator" className="text-indigo-600 underline text-sm">
            Run Another Calculation
          </Link>
          <Link href="/laws" className="text-indigo-600 underline text-sm">
            Check State Laws
          </Link>
        </div>
      </div>
    </div>
  )
}
