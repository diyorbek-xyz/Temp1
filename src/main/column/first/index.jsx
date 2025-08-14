import React from "react";
import image from "../../../img/tm-1800x600-01.jpg";

export default () => {
	return (
		<section id="first" className="py-10">
			<div className="text-center">
				<h1 className="text-[40px] font-medium text-sky-700">Lumino Bootstrap 4.0 Columns</h1>
				<p className="font-extralight mt-8 text-[20px]">Etiam at rhoncus nisl. Nunc rutrum ac ante euismod cursus.</p>
				<p className="font-extralight mb-9 text-[20px]">Suspendisse imperdiet feugiat massa nex iaculis.</p>
			</div>
			<div className="mx-auto w-[82%] font-extralight">
				<img src={image} />
				<p className="mx-8 my-10 mt-19 text-[19px]">
					Lumino theme is a Bootstrap 4.0 mobile compatible layout for your website. Cras dolor neque, mollis
					et tortor eget, ornare hendrerit lectus. Donec condimentum leo ut elementum consequat. Sed
					condimentum sagittis neque in iaculis. Duis quis libero nec mauris porta luctus et sit amet turpis.
					Proin auctor tortor quis ipsum dignissim, quis congue tortor.
				</p>
				<p className="mx-8 my-10 text-[19px]">
					Aliquam non vestibulum mi, sed volutpat ipsum. Nunc ultricies quam id mi semper, vitae mattis mi
					iaculis. Nullam tincidunt vehicula turpis at porttitor. Sed bibendum odio non maximus suscipit.
					Pellentesque consectetur orci id rutrum lacinia.
				</p>
				<div className="flex justify-center">
					<button className="mx-2 cursor-pointer rounded-full border-2 border-[#666666] bg-[#666666] px-14 py-3 text-2xl text-white transition-all duration-300 ease-in-out hover:bg-white hover:text-[#666666]">
						Large
					</button>
					<button className="mx-2 cursor-pointer rounded-full border-2 border-[#666666] bg-white px-14 py-3 text-2xl text-[#666666] transition-all duration-300 ease-in-out hover:bg-[#666666] hover:text-white">
						Large
					</button>
				</div>
			</div>
		</section>
	);
};
