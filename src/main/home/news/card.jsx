import React from "react";

export default function Card({ data }) {
	return (
		<div className={`flex bg-white my-15 ${data.aligned ? "flex-row-reverse" : ""}`}>
			<img src={data.image} width="50%" className="object-cover"/>
			<div className="box-border flex w-[50%] flex-col p-10 align-super">
				<h1 className="text-3xl">{data.title}</h1>
				<p className="my-8 text-xl leading-8">{data.text}</p>
				<button className="w-40 self-end justify-self-end rounded-full border-2 border-sky-500 py-2.5 text-xl font-semibold text-sky-500 hover:bg-sky-500 hover:text-white">
					{data.button}
				</button>
			</div>
		</div>
	);
}
