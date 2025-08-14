import React from "react";
import data from "../../../data";
import Card from "./card";

export default () => {
	return (
		<section id="news" className="bg-[#F4F4F4] text-[#666666] py-1">
			<div className="w-[88%] mx-auto">
				{data.news.map((e, i) => {
					return <Card data={e} key={i} />;
				})}
			</div>
		</section>
	);
};
