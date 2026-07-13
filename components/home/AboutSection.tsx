export default function AboutSection() {
  return (
    <section className="bg-white px-6 py-16 sm:px-10 md:px-12 lg:px-16 flex flex-col md:flex-row items-center gap-10">

      <div className="flex flex-col flex-1">

        <p className="text-[#C47742] font-medium mb-3">
          About the School
        </p>

        <p className="text-gray-700 leading-relaxed text-lg">
          <b className="block text-black text-4xl mb-2">
            A Legacy of Creative
            <span className="block"> Excellence</span>
          </b>
          Founded on the belief that art transforms society, Atelier School of Art & Design has been cultivating creative talent for over five decades. Our intimate studio environment, distinguished faculty, and interdisciplinary approach prepare students to lead in art, design, and visual culture.
        </p>
      </div>

      {/* Image */}
      <div className="flex-1">
        <img
          src="/university_image.png"
          alt="university"
          className="w-full h-auto rounded-lg object-cover"
        />
      </div>

    </section>
  );
}