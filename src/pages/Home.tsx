export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

      {/* PROFILE */}
      <div className="md:col-span-1 space-y-4">

        <img
          src="https://i.pravatar.cc/300"
          alt="Profile"
          className="rounded-lg border w-full"
        />

        <h1 className="text-xl font-semibold">Ayesha Azam</h1>

        <p className="text-sm text-gray-600">
          PhD Researcher<br />
          AI • AR • Healthcare Education
        </p>

        <div className="text-sm text-gray-600 space-y-1">
          <p>University of Limerick</p>
          <p>yourname@email.com</p>
        </div>

        <a href="/cv.pdf" className="text-blue-600 text-sm underline">
          Download CV
        </a>
      </div>

      {/* INTRO */}
      <div className="md:col-span-2 space-y-6">

        <h2 className="text-3xl font-semibold">
          Welcome
        </h2>

        <p className="text-gray-700 leading-relaxed">
          I am a PhD researcher working on Artificial Intelligence,
          Augmented Reality, and Healthcare Education systems.
          My work focuses on building intelligent immersive learning systems
          that improve clinical training and medical simulation.
        </p>

        <div className="border-l-2 pl-4 text-gray-600">
          “Building the next generation of intelligent learning environments.”
        </div>

      </div>
    </div>
  )
}