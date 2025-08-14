import React from "react";

export default () => {
	return (
		<section id="contact" className="bg-[#F4F4F4] py-15">
			<h1 className="text-center text-[45px] font-bold text-sky-700">Contact Us</h1>
			<div className="mx-auto mt-9 grid w-[90%] grid-cols-3 gap-10">
				<div className="col-[1/3] grid grid-cols-2 gap-7">
					<input className="bg-white px-3 py-4 text-xl" placeholder="Name" type="text" />
					<input className="bg-white px-3 py-4 text-xl" placeholder="Email" type="email" />
					<input className="col-[1/3] bg-white px-3 py-4 text-xl" placeholder="Subject" type="text" />
					<textarea className="col-[1/3] bg-white px-3 py-4 text-xl" placeholder="Message" rows="7" />
					<button className="col-[2/3] ml-auto w-40 rounded-full border-2 py-3 text-xl text-sky-500">
						Submit
					</button>
				</div>
				<div className="text-[18px]">
					<h1 className="text-[25px] font-bold text-sky-500">Etiam at rhoncus nisl</h1>
					<p className="my-5">
						Nunc rutrum ac ante euismod cursus. Suspendisse imperdiet feugiat massa nec iaculis
					</p>
					<p>
						Tel: <a href="tel:010-020-0340">010-020-0340</a>
					</p>
					<p>
						Email: <a href="mailto:info@company.com">info@company.com</a>
					</p>
				</div>
			</div>
		</section>
	);
};
