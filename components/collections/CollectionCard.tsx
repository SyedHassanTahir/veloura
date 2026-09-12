  import Image from "next/image";
  import Link from "next/link";


  interface CollectionCardProps {
    title: string;
    description: string;
    image: string;
    link: string;
  }


  export default function CollectionCard({
    title,
    description,
    image,
    link,
  }: CollectionCardProps) {

    return (
      <div
        className="
        group
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-sm
        transition
        hover:-translate-y-2
        hover:shadow-xl
        "
      >


        <div
          className="
          relative
          h-56
          w-full
          "
        >

          <Image
  src={image}
  alt={title}
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="
  object-cover
  transition
  duration-500
  group-hover:scale-110
  "
/>

        </div>



        <div className="p-6">


          <h3
            className="
            text-xl
            font-bold
            text-gray-900
            "
          >
            {title}
          </h3>



          <p
            className="
            mt-2
            text-sm
            leading-relaxed
            text-gray-500
            "
          >
            {description}
          </p>



          <Link
            href={link}
            className="
            mt-5
            inline-block
            rounded-full
            bg-black
            px-5
            py-2.5
            text-sm
            font-semibold
            !text-white
            transition
            hover:bg-[#C8A45D]
            "
          >
            Explore Collection
          </Link>


        </div>


      </div>
    );
  }