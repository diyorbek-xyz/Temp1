import React from "react";
import image from "../../../img/tm-lumino-logo.png";
import { Button } from "react-scroll";

export default () => {
	return (
		<section
			id="intro"
			className="h-screen content-end pb-20 bg-[url(./img/home-bg.jpg)] bg-cover bg-fixed text-white box-border"
		>
			<div align="center">
				<img src={image} />
				<h1 className="my-8 text-4xl">Lumino</h1>
				<h1 className="my-12 text-2xl">Free Bootstrap 4.0 Website Template</h1>
				<Button
					className="cursor-pointer rounded-full border-2 border-white px-15 py-4 text-2xl transition-all duration-200 ease-in-out hover:bg-white hover:text-black"
					to="news"
				>
					Begin
				</Button>
			</div>
		</section>
	);
};
