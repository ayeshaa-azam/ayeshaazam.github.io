export default function CV() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">

      <h1 className="text-2xl font-semibold mb-6">Curriculum Vitae</h1>

      <section className="space-y-4">

        <div>
          <h2 className="font-semibold">Education</h2>
          <p className="text-gray-700">PhD — University of Limerick</p>
        </div>

        <div>
          <h2 className="font-semibold">Experience</h2>
          <ul className="text-gray-700 list-disc ml-5">
            <li>Teaching Assistant — AI</li>
            <li>Lab Demonstrator — Programming</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold">Skills</h2>
          <p className="text-gray-700">
            Python, AI, React, LangChain, AR/VR, Knowledge Graphs
          </p>
        </div>

      </section>
    </div>
  )
}