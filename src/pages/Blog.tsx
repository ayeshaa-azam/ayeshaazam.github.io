export default function Blog() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">

      <h1 className="text-2xl font-semibold mb-6">Blog</h1>

      <p className="text-gray-700 mb-6">
        Research notes, tutorials, and project updates.
      </p>

      <div className="space-y-6">

        <div className="border-b pb-4">
          <h2 className="font-medium">
            Building RAG Systems for Education
          </h2>
          <p className="text-sm text-gray-600">May 2026</p>
        </div>

        <div className="border-b pb-4">
          <h2 className="font-medium">
            Why AR Matters in Healthcare Training
          </h2>
          <p className="text-sm text-gray-600">April 2026</p>
        </div>

      </div>
    </div>
  )
}