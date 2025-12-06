export default function HealthPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Sistema Operacional</h1>
        <p className="text-gray-600 mb-4">O blog está funcionando corretamente.</p>
        <div className="text-sm text-gray-500">
          <p>API Health Check: <code className="bg-gray-100 px-2 py-1 rounded">/health</code></p>
        </div>
      </div>
    </div>
  );
}
