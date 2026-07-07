import Image from "next/image";

export default function SchoolOverview() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16 flex flex-col items-center">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 w-full">
        <div className="flex flex-col flex-1 mt-2">
          <p className="text-black font-medium mb-1">School Overview</p>

          <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
            <b className="block text-black text-2xl sm:text-3xl lg:text-4xl mb-2">
              Ethiopia's Premier Arts Institution
            </b>
            Alle School of Fine Art and Design, part of Addis Ababa
            University, is the oldest and most distinguished institution for
            visual arts education in Ethiopia and the Horn of Africa. Located
            in the heart of Addis Ababa, our school has produced many of the
            region's most celebrated artists, designers, and art educators.
            <br />
            <br />
            Our name honors Ale Felege Selam — known as "Alle" — one of
            Ethiopia's pioneering modern artists, whose vision and dedication
            to arts education laid the foundation for what our school has
            become.
            <br />
            <br />
            Today, with over 1,200 students and 85 faculty members, Alle
            remains at the forefront of arts education, research, and
            cultural engagement in East Africa.
          </p>
        </div>

        <div className="flex-1 flex justify-center items-center p-0 lg:p-8">
          <Image
            src="/about/overview_img.png"
            alt="university"
            width={500}
            height={350}
            className="w-full rounded-lg max-w-md h-auto"
          />
        </div>
      </div>

      <div>
        <button className="bg-[#C8723A] hover:bg-[#b5622e] transition-colors px-6 py-3 sm:px-4 sm:py-4 text-white mt-8">
          Explore Program
        </button>
      </div>
    </section>
  );
}