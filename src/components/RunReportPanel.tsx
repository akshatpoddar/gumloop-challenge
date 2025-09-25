interface RunReportPanelProps {
  isOpen: boolean;
  onClose: () => void;
  isRunning: boolean;
  results: string[];
}

export function RunReportPanel({ isOpen, onClose, isRunning, results }: RunReportPanelProps) {
  return (
    <div
      className={`fixed top-20 right-4 h-[90vh] w-96 bg-white border border-gray-200 rounded-lg transform transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      } z-40`}
    >
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-xl font-bold">
          Run Report {isRunning && <span className="text-blue-500">⚡</span>}
        </h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 p-1"
        >
          ✕
        </button>
      </div>
      <div className="p-4 overflow-y-auto h-[calc(90vh-80px)]">
        {results.length === 0 && !isRunning ? (
          <p className="text-gray-600">No execution results yet. Click "Run Flow" to start.</p>
        ) : (
          <div className="space-y-2">
            {results.map((result, index) => (
              <div
                key={index}
                className={`p-2 rounded text-sm ${
                  result.includes("❌")
                    ? "bg-red-50 text-red-700 border border-red-200"
                    : result.includes("✅")
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-blue-50 text-blue-700 border border-blue-200"
                }`}
              >
                {result}
              </div>
            ))}
            {isRunning && (
              <div className="p-2 rounded text-sm bg-yellow-50 text-yellow-700 border border-yellow-200">
                🔄 Executing flow...
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
