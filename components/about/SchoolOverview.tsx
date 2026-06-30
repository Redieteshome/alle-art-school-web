
import Image from "next/image"
export default function SchoolOverview() {
  return (
    <section className="bg-white px-15 py-15  flex flex-col items-center ">
      <div className="flex flex-row">
        <div className="flex flex-col flex-1 mt-2">

          <p className="text-black font-medium mb-1">
            School Overview
          </p>

          <p className="text-gray-700 leading-relaxed text-lg">
            <b className="block text-black text-4xl ">
              Ethiopia's Premier Arts Institution
            </b>
            Alle School of Fine Art and Design, part of Addis Ababa University, is the oldest and most distinguished institution for visual arts education in Ethiopia and the Horn of Africa. Located in the heart of Addis Ababa, our school has produced many of the region's most celebrated artists, designers, and art educators.
            <br />
            Our name honors Ale Felege Selam — known as "Alle" — one of Ethiopia's pioneering modern artists, whose vision and dedication to arts education laid the foundation for what our school has become.
            <br />
            Today, with over 1,200 students and 85 faculty members, Alle remains at the forefront of arts education, research, and cultural engagement in East Africa.
          </p>

        </div>

        <div className="flex-1 p-20  max-h-[400px]">
          <Image
            src="/about/overview_img.png"
            alt="university"
            width={400}
            height={200}
            className="w-full rounded-lg max-w-md"
          />
        </div>

      </div>
      <div >
        <button className="bg-[#C8723A] hover:bg-[#b5622e] transition-colors px-4 py-4 text-white mt-4">
          Explore Program
        </button>
      </div>
    </section>
  );
}