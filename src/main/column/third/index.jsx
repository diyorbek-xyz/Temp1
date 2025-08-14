import React from "react";
import data from "../../../data";

export default () => {
	return (
		<section id="third" className="mx-auto py-10 w-[82%]">
			<h1 className="my-9 text-3xl text-sky-600">Full-width large table</h1>
			<table className="w-full text-xl">
				<thead>
					<tr className="border-y border-gray-200">
						{data.tcolumn.header.map((e, i) => {
							return (
								<th key={i} className="px-2 py-3 text-start">
									{e}
								</th>
							);
						})}
					</tr>
				</thead>
				<tbody>
					{data.tcolumn.items.map((e, i) => {
						return (
							<tr
								key={i}
								className={
									i % 2 == 0
										? "border-y border-gray-200 bg-gray-100 font-extralight"
										: "border-y border-gray-200 bg-white font-extralight"
								}
							>
								{e.map((k, i) => {
									return (
										<td className="px-2 py-3" key={i}>
											{k}
										</td>
									);
								})}
							</tr>
						);
					})}
				</tbody>
			</table>
		</section>
	);
};
