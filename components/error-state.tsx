interface ErrorStateProps {
  error: string
}

export default function ErrorState({ error }: ErrorStateProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-red-900 border border-red-700 rounded-lg p-6">
          <h1 className="text-2xl font-bold text-red-200 mb-2">Error</h1>
          <p className="text-red-100">{error}</p>
        </div>
      </div>
    </main>
  )
}
