import React from "react";
import data from "../../../data";

export default () => {
	return (
		<section id="gallery" className="py-15">
			<div className="text-center">
				<h1 className="text-[40px] font-bold text-sky-700">Lorem ipsum dolor sit amet</h1>
				<p className="mt-8 text-[19px]">Etiam at rhoncus nisl. Nunc rutrum ac ante euismod cursus.</p>
				<p className="mb-9 text-[19px]">Suspendisse imperdiet feugiat massa nex iaculis.</p>
			</div>
			<div className="mx-auto grid w-[88%] grid-cols-4">
				{data.gallery.map((e, i) => {
					return (
						<a href="#">
							<img src={e} />
						</a>
					);
				})}
			</div>
		</section>
	);
};
