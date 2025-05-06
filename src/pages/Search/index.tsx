import { Helmet } from "react-helmet";
import { Text, Input } from "../../components";
import Header from "../../components/Header";
import {CloseSVG} from "../../components/Input/close";
import SearchRowpopularOne from "./SearchRowpopularOne";
import React from "react";

export default function SearchPage() {
  const [searchBarValue1, setSearchBarValue1] = React.useState("");

  return (
    <>
      <Helmet>
        <title>Roman's kh</title>
        <meta
          name="description"
          content="Web site created using create-react-app"
        />
      </Helmet>
      <div className="h-full w-full bg-[#ffffff]">
        <Header />
        <div className="flex justify-center border-t border-solid border-[#dddbdc] p-[1.50rem] md:flex-col sm:p-[1.25rem]">
          <Input
            shape="round"
            name="search_one"
            placeholder="Search"
            value={searchBarValue1}
            onChange={(e) => setSearchBarValue1(e.target.value)}
            suffix={
              searchBarValue1.length > 0 ? (
                <CloseSVG onClick={() => setSearchBarValue1("")} />
              ) : null
            }
            className="w-[50%] rounded px-[1.00rem] tracking-[0.00rem] md:w-full"
          />
        </div>
        <div className="flex px-[1.00rem]">
          <Text
            as="p"
            className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
          >
            Cancel
          </Text>
        </div>
        <SearchRowpopularOne />
      </div>
    </>
  );
}
