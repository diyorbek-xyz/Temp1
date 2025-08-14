import firstImage1 from "./img/tm-600x300-01.jpg";
import firstImage2 from "./img/tm-600x300-02.jpg";
import firstImage3 from "./img/tm-600x300-03.jpg";
import galleryImage1 from "./img/tm-450x300-01.jpg";
import galleryImage2 from "./img/tm-450x300-02.jpg";
import galleryImage3 from "./img/tm-450x300-03.jpg";
import galleryImage4 from "./img/tm-450x300-04.jpg";
import galleryImage5 from "./img/tm-450x300-05.jpg";
import galleryImage6 from "./img/tm-450x300-06.jpg";
import galleryImage7 from "./img/tm-450x300-07.jpg";
import galleryImage8 from "./img/tm-450x300-08.jpg";
import galleryImage9 from "./img/tm-450x300-09.jpg";
import galleryImage10 from "./img/tm-450x300-10.jpg";
import galleryImage11 from "./img/tm-450x300-11.jpg";
import galleryImage12 from "./img/tm-450x300-12.jpg";
import secondImage1 from "./img/tm-700x350-01.jpg";
import secondImage2 from "./img/tm-700x350-02.jpg";
import secondImage3 from "./img/tm-500x250-01.jpg";
import secondImage4 from "./img/tm-500x250-02.jpg";
import secondImage5 from "./img/tm-500x250-03.jpg";

const data = {
	navLinks: [
		{
			name: "intro",
			link: "intro",
		},
		{
			name: "news",
			link: "news",
		},
		{
			name: "gallery",
			link: "gallery",
		},
		{
			name: "contact",
			link: "contact",
		},
		{
			name: "columns",
			link: "/columns",
		},
	],
	colLinks: [
		{
			name: "home",
			link: "/",
		},
		{
			name: "one column",
			link: "first",
		},
		{
			name: "second column",
			link: "second",
		},
		{
			name: "three column",
			link: "third",
		},
	],
	news: [
		{
			image: firstImage1,
			title: "Nulla molestie euismod",
			text: 'Lumino theme is a Bootstrap 4.0 mobile compatible layout for your website. Check "columns" page for one, two, three columns and tables.',
			button: "Preview",
		},
		{
			image: firstImage2,
			title: "Nulla molestie euismod",
			text: "You may download, modify and use this template as you wish. Lumino HTML5 template is a fully responsive mobile ready for any kind of website.",
			button: "Detail",
			aligned: true,
		},
		{
			image: firstImage3,
			title: "Nulla molestie euismod",
			text: "Credit goes to Unsplash for images used in this website template. Nulla sit amet tristique lacus. Etiam blandit ex vitae mauris gravida.",
			button: "Read",
		},
	],
	gallery: [
		galleryImage1,
		galleryImage2,
		galleryImage3,
		galleryImage4,
		galleryImage5,
		galleryImage6,
		galleryImage7,
		galleryImage8,
		galleryImage9,
		galleryImage10,
		galleryImage11,
		galleryImage12,
	],
	tcolumn: {
		header: ["Title", "Description", "Category", "Price"],
		items: [
			["Row 1", "In consectetur et dolor eget mollis", "First", "$1,000"],
			["Row 2", "Donec porta augue vitae egestas eleifend", "First", "$1,500"],
			["Row 3", "Aliquam in nibh elementum", "Second", "$2,000"],
			["Row 4", "Donec porta augue vitae egestas", "Second", "$2,500"],
			["Row 5", "Nunc lacinia vehicula upsum", "Second", "$3,000"],
			["Row 6", "Porttitor rhoncus vel vitae libero", "First", "$3,500"],
			["Row 7", "Nulla neque ligula, bibendum vitae", "First", "$4,000"],
		],
	},
	scolumn: [
		{
			image: secondImage1,
			text1: "Proin auctor tortor quis ipsum dignissim, quis congue tortor scelerisque. Etiam malesuada efficitur elit, ut pellentesque mi pellentesque ut.",
			text2: "Nullam tincidunt vehicula turpis at porttitor. Sed bibendum odio non maximus suscipit. Pellentesque consectetur orci id rutrum lacinia.",
			left: true,
		},
		{
			image: secondImage2,
			table: [
				["Aliquam in nibh elementum", "$100"],
				["Donec porta augue vitae egestas", "$200"],
				["Nunc lacinia vehicula ipsum", "$300"],
				["Porttitor rhoncus vel vitae libero", "$400"],
				["Nulla neque ligula, bibendum vitae", "$500"],
			],
			right: true,
		},
		{
			image: secondImage3,
			text1: "Proin auctor tortor quis ipsum dignissim, quis congue tortor scelerisque. Etiam malesuada efficitur elit, ut pellentesque mi pellentesque ut.",
			button: true,
			color:"sky-500"
		},
		{
			image: secondImage4,
			text1: "Proin auctor tortor quis ipsum dignissim, quis congue tortor scelerisque. Etiam malesuada efficitur elit, ut pellentesque mi pellentesque ut.",
			button: true,
			color:"gray-600"
		},
		{
			image: secondImage5,
			text1: "Proin auctor tortor quis ipsum dignissim, quis congue tortor scelerisque. Etiam malesuada efficitur elit, ut pellentesque mi pellentesque ut.",
			button: true,
			color:"green-700"
		},
	],
};

export default data;