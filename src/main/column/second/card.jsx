export default function Card({ data }) {
	const { image, text1, text2, button, table, left, right, color } = data;
	function setColor() {
		switch (color) {
			case "gray-600":
				return "bg-gray-600 text-white hover:bg-white hover:text-gray-600";
			case "sky-500":
				return "bg-sky-500 text-white hover:bg-white hover:text-sky-500";
			case "green-700":
				return "bg-green-700 text-white hover:bg-white hover:text-green-700";
		}
	}
	return (
		<div className={`${left ? `col-span-3` : right ? `col-span-3` : "col-span-2"} h-[55%]`}>
			<img src={image} />
			{table ? (
				<table className="h-full w-full">
					{table.map((e, i) => {
						return (
							<tr
								key={i}
								className={`${i % 2 == 0 ? "bg-gray-100" : "bg-white"} border-y border-gray-200 font-extralight`}
							>
								{e.map((k, i) => {
									return (
										<td className="px-4" key={i}>
											{k}
										</td>
									);
								})}
							</tr>
						);
					})}
				</table>
			) : (
				<div>
					<p className="p-5 pt-9 text-[19px] leading-[190%] font-extralight">{text1}</p>
					{text2 ? <p className="p-5 pb-9 text-[19px] leading-[190%] font-extralight">{text2}</p> : null}
					{button ? (
						<div className="flex justify-center">
							<button
								className={
									`mx-2 cursor-pointer rounded-full border-2 px-11 py-2 text-xl text-white transition-all duration-300 ease-in-out hover:bg-white ` +
									setColor()
								}
							>
								Read
							</button>
							<button
								className={
									`mx-2 cursor-pointer rounded-full border-2 bg-white px-11 py-2 text-xl transition-all duration-300 ease-in-out hover:text-white ` +
									setColor()
								}
							>
								Read
							</button>
						</div>
					) : (
						""
					)}
				</div>
			)}
		</div>
	);
}
