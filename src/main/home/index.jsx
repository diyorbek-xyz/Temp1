import React from "react";
import Home from "./home";
import News from "./news";
import Gallery from "./gallery";
import Contact from "./contact";
import Navbar from "../navbar";
import data from "../../data";

export default () => {
	return (
		<>
			<Navbar data={data.navLinks} />
			<main>
				<Home />
				<News />
				<Gallery />
				<Contact />
			</main>
		</>
	);
};
