import { Text, Heading } from "../../components";
import React from "react";

export default function BlogpostColumnnailthe() {
  return (
    <div className="mt-[1.88rem] flex flex-col items-start gap-[2.25rem] pl-[1.25rem] pr-[3.50rem] md:px-[1.25rem]">
      <Heading
        size="heading8xl"
        as="h2"
        className="text-[2.50rem] font-semibold md:text-[2.38rem] sm:text-[2.25rem]"
      >
        Nail the Classics
      </Heading>
      <Text
        size="text5xl"
        as="p"
        className="w-[84%] text-[1.50rem] font-normal leading-[2.06rem] !text-[#000000] md:w-full md:text-[1.38rem]"
      >
        <span>
          Do pure winter chic with &nbsp;
          <a href="#" className="inline underline">
            classic cashmere white sweater
          </a>
          .
        </span>
        <span>
          Made in the softest cashmere, it’s a sweater that will last season
          after season.
          <span className="text-[#00ccff]"> Effortlessly</span> elevating{" "}
          <span className="text-[#0061ff]">any</span> winter outfit, a white
          sweater is a must for any capsule collection. Just make&nbsp;
          <a href="#" className="inline underline">
            sure you keep it clean and stain free
          </a>
          , to maintain that clean, polished look.
          <span className="text-[#00ccff]"> Pair it with</span> dark jeans
          or&nbsp;
          <a href="#" className="inline underline">
            Utility Barrel pants
          </a>{" "}
          for a casual yet refined ensemble, or layer it over a collared shirt
          for a preppy touch.
        </span>
      </Text>

      <Heading
        size="heading8xl"
        as="h3"
        className="text-[2.50rem] font-semibold md:text-[2.38rem] sm:text-[2.25rem]"
      >
        Monochromatic Magic
      </Heading>
      <Text
        size="text5xl"
        as="p"
        className="w-[84%] text-[1.50rem] font-normal leading-[2.06rem] !text-[#000000] md:w-full md:text-[1.38rem]"
      >
        <span>
          Nothing feels more luxe than an all-white winter outfit. And the best
          part? You <span className="text-[#00ccff]">don’t</span> have to{" "}
          <span className="text-[#0061ff]">break</span> the bank to create a
          super chic top-to-toe look.
          <span className="text-[#00ccff]"> Pair</span>{" "}
          <a href="#" className="inline underline">
            corduroy pants
          </a>{" "}
          in a modern wide-legged silhouette with a relaxed&nbsp;
          <a href="#" className="inline underline">
            Oxford style white shirt
          </a>{" "}
          for a mix-and-match texture play.
          <br />
          <br />
          Extra points if you add a&nbsp;
          <a href="#" className="inline underline">
            white blazer
          </a>
          ,&nbsp;
          <a href="#" className="inline underline">
            cardigan
          </a>
          , or&nbsp;
          <a href="#" className="inline underline">
            sweater
          </a>
          .<span className="text-[#00ccff]">Accessorize</span> with subtle
          metallic accents or a bold red{" "}
          <span className="text-[#ff3366]">lip</span> for a pop of{" "}
          <span className="text-[#0061ff]">color</span>, letting your outfit
          take center stage.
        </span>
      </Text>

      <Heading
        size="heading8xl"
        as="h4"
        className="text-[2.50rem] font-semibold md:text-[2.38rem] sm:text-[2.25rem]"
      >
        Keep Warm in White
      </Heading>
      <Text
        size="text5xl"
        as="p"
        className="w-[84%] text-[1.50rem] font-normal leading-[2.06rem] !text-[#000000] md:w-full md:text-[1.38rem]"
      >
        <span>Stay warm all winter long with</span>
        <a href="#" className="inline underline">
          white puffer jacket puffer jacket. This durable, cold weather jacket
          is puffed-up for extra warmth, giving an on-point blown out
          silhouette. A white coat not only stands out against the sea of dark
          winter jackets but also provides a fun canvas for experimenting with
          textures and patterns. Throw on a white coat over a neutral-toned
          outfit for an easy elegant look.
        </a>
      </Text>
    </div>
  );
}
