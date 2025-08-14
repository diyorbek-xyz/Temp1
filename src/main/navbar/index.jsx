import React, { useState } from "react";
import { Link } from "react-router";
import { Button } from "react-scroll";

export default ({ data, changed }) => {
	const [change, setChange] = useState("bg-black/30");
	window.onscroll = () => {
		if (window.pageYOffset >= window.innerHeight - 80 && !changed) {
			if (change !== "bg-[#373a3c]/100") {
				setChange("bg-[#373a3c]/100");
			}
		} else {
			if (change !== "bg-black/30") {
				setChange("bg-black/30");
			}
		}
	};

	return (
		<header
			className={`${!changed ? change : "bg-[#373a3c]/100"} fixed w-full transition-all duration-500 ease-in-out`}
		>
			<nav className="flex items-center justify-center py-6 text-2xl text-white">
				{data.map(({ name, link }, i) => {
					if (name == "columns" || name == "home") {
						return (
							<Link
								className="font-extralight mx-12 cursor-pointer capitalize transition-all duration-500 ease-in-out hover:text-sky-500"
								to={link}
								key={i}
							>
								{name}
							</Link>
						);
					} else {
						return (
							<Button
								className="font-extralight mx-12 cursor-pointer capitalize transition-all duration-500 ease-in-out hover:text-sky-500"
								activeClass="text-sky-500"
								to={link}
								key={i}
								offset={-80}
								spy
								smooth
							>
								{name}
							</Button>
						);
					}
				})}
			</nav>
		</header>
	);
};
