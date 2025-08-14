import React from "react";
import { Route, Routes } from "react-router";
import First from "./main/home";
import Footer from "./main/footer";
import Column from "./main/column";

const App = () => {
	return (
		<div className="text-[#373a3c]">
			<Routes>
				<Route path="/" element={<First />} />
				<Route path="/columns" element={<Column />} />
			</Routes>
			<Footer />
		</div>
	);
};

export default App;
