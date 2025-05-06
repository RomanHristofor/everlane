import { Text, Heading } from "../../components";
import React from "react";

export default function BlogpostColumntexturesa() {
  return (
    <div className="mt-[2.13rem] flex flex-col items-center gap-[2.13rem] px-[3.50rem] md:px-[1.25rem]">
      <div className="flex w-[72%] flex-col items-start gap-[2.13rem] md:w-full">
        <Heading
          size="heading8xl"
          as="h2"
          className="text-[2.50rem] font-semibold md:text-[2.38rem] sm:text-[2.25rem]"
        >
          Textures and Layers
        </Heading>
        <Text
          size="text5xl"
          as="p"
          className="w-full text-[1.50rem] font-normal leading-[2.06rem] !text-[#000000] md:text-[1.38rem]"
        >
          <span>
            <span className="text-[#0061ff]">Winter</span> fashion is all about
            layering, and white outfits provide the perfect base for playing
            with textures and layers. Start with your&nbsp;
          </span>
          <a href="#" className="inline underline">
            white turtleneck&nbsp;
          </a>
          <span>
            and experiment <span className="text-[#0061ff]">with</span>{" "}
            different fabrics like wool, cashmere, and silk to add depth and
            interest to your look. &nbsp;
          </span>
          <a href="#" className="inline underline">
            white silk blouse
          </a>
          <span>
            &nbsp;layered under a chunky knit sweater or a white wool skirt
            paired <span className="text-[#0061ff]">with</span> a&nbsp;
          </span>
          <a href="#" className="inline underline">
            turtleneck creates a textural look that&#39;s both cozy and chic.
            <br />
            <br />
          </a>
        </Text>
      </div>

      <div className="flex w-[72%] flex-col items-start gap-[2.38rem] md:w-full">
        <Heading
          size="heading8xl"
          as="h3"
          className="text-[2.50rem] font-semibold md:text-[2.38rem] sm:text-[2.25rem]"
        >
          Accessorize with Neutrals
        </Heading>
        <Text
          size="text5xl"
          as="p"
          className="w-full text-[1.50rem] font-normal leading-[2.06rem] !text-[#000000] md:text-[1.38rem]"
        >
          <span>
            <span className="text-[#00cc66]">When</span> working with a
            predominantly white palette, neutrals become your best friends.
            From&nbsp;
          </span>
          <a href="#" className="inline underline">
            white leather <span className="text-[#00cc66]">Chelsea</span> boots
          </a>
          <span>&nbsp;to&nbsp;</span>
          <a href="#" className="inline underline">
            off-white beanies
          </a>
          <span>
            ,&nbsp;mix in plenty of winter-ready accessories and shoes for those
            finishing outfit tonal touches.
            <br />
            <br />
            <span className="text-[#00cc66]">So</span>, step into the season
            with confidence, and <span className="text-[#0061ff]">let</span>{" "}
            your winter whites make a bold and beautiful statement.{" "}
            <span className="text-[#00cc66]">Shop</span> our&nbsp;
          </span>
          <a href="#" className="inline underline">
            winter white edit here.
            <br />
          </a>
        </Text>
      </div>
    </div>
  );
}
