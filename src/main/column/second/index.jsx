import React from "react";
import data from "../../../data";
import Card from "./card";

export default () => {
	return (
		<section id="second" className="mx-auto w-[82%]">
			<div className="grid grid-cols-6 gap-8 gap-y-30">
				{data.scolumn.map((e, i) => {
					console.log(e);
					return <Card data={e} key={i} />;
				})}
			</div>
		</section>
	);
};
