import React from "react";
import Navbar from "../navbar";
import data from "../../data";
import First from "./first";
import Third from "./third";
import Second from "./second";

export default () => {	
	return (
		<>
			<Navbar data={data.colLinks} changed />
			<div className="py-10" />
			<main>
				<First />
				<Second />
				<Third />
			</main>
		</>
	);
};
