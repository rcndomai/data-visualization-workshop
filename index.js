// display the text on the console
console.log('hello world')

// document refers to the HTML web

// getElementId will retrieve the element using id attribute
const dateElement = document.getElementById("date")

console.log(dateElement)

//Date() method will retrieve the current date
let currentDate = new Date();

console.log(currentDate)

// declaring element to the front
// dateElement.innerHTML = currentDate

// created new variable to display the date more specific
let dateOptions = {year: 'numeric', month: 'long', day: 'numeric'}

// localedatestring => changing the dateformat like in US
dateElement.innerHTML = currentDate.toLocaleDateString("en-US", dateOptions)

// Rapid API code for retrieving 100 trending twitter topics in the ph
const url = 'https://twitter-trends5.p.rapidapi.com/twitter/request.php';
const options = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': 'de8e593c51mshfca34decbec4c83p1a1747jsn4ee1c2c8ca19',
		'x-rapidapi-host': 'twitter-trends5.p.rapidapi.com',
		'Content-Type': 'application/x-www-form-urlencoded'
	},
	body: new URLSearchParams({woeid: "23424934"})
};
let graphData = [];
// fetch method retrieves the  data info from the provided url
// in json format
fetch(url, options).then(res => res.json()).then(data=> {
	console.log(data)

	for(let i = 0; i < 25; i++){
		graphData.push({
			name:data.trends[i].name,
			volume:data.trends[i].volume,

		})
	}

	// for loop
	for(let i = 0; i < graphData.length; i++){
		console.log(graphData[i]);
		console.log(graphData[i].name);
		console.log(graphData[i].queryUrl);
		console.log(graphData[i].volume);
	}

	// map method automatically map/checks no need condition and iteration the map will do the work
	// iterates the array and returns an array of result
	let topics = graphData.map(object => {
		console.log(object);
		console.log(object.name);
		return object.name

	})

	console.log("topics:", topics)

	let volumes = graphData.map(object=> {
		console.log(object);
		console.log(object.volume);
		return object.volume
	})

	console.log("volumes:", volumes)


	const myChart = document.getElementById("myChart");

	let barChart = new Chart(myChart, {
		type: 'bar',
		data: {
		  labels: topics,
		  datasets: [{
		    label: '# of X',
		    data: volumes,
		    borderWidth: 2,
		    backgroundColor: [
		    		'rgba(255, 99, 132, 0.2)',
		    		'rgba(255, 159, 64, 0.2)',
		    		'rgba(255, 205, 86, 0.2)',
		    		'rgba(75, 192, 192, 0.2)',
		    		'rgba(54, 162, 235, 0.2)',
		    		'rgba(153, 102, 255, 0.2)',
		    		'rgba(201, 203, 207, 0.2)'
		        ],
		        borderColor: [
		    		'rgb(255, 99, 132)',
		    		'rgb(255, 159, 64)',
		    		'rgb(255, 205, 86)',
		    		'rgb(75, 192, 192)',
		    		'rgb(54, 162, 235)',
		    		'rgb(153, 102, 255)',
		    		'rgb(201, 203, 207)'
		        ],
		        hoverBackgroundColor: [
		        	'rgb(255, 99, 132)',
		        	'rgb(255, 159, 64)',
		        	'rgb(255, 205, 86)',
		        	'rgb(75, 192, 192)',
		        	'rgb(54, 162, 235)',
		        	'rgb(153, 102, 255)',
		        	'rgb(201, 203, 207)'
		        ]
		  }]
		},
		options: {
		  scales: {
		    y: {
		      beginAtZero: true
		    }
		  },
		  indexAxis: 'y'
		}
		});
})

// =========================
// dummy data to comment out
// =========================


// // JavaScript Object ({})
// let myPost = {
// 	// property:value
// 	name: "Lee Sung Kyung",
// 	queryUrl: "search?q=%22Lee+Sung+Kyung%22",
// 	volume: 31799,
// 	followers: 3895734
// }

// console.log(myPost);

// // values in the object can be accessed through the dot notation
// console.log(myPost.name);
// console.log(myPost.queryUrl);
// console.log(myPost.volume);
// console.log(myPost.followers);

// // js arrays ([])
// let graphData = [
// 	/*0*/{name: "#PorDeeReunion", queryUrl: "search?q=%23PorDeeReunion", volume: 67000},
// 	/*1*/{name: "#BGYO3rdAnniversary", queryUrl: "search?q=%23BGYO3rdAnniversary", volume: 27400}
// ];

// console.log(graphData);
// // Arrays use "index" as the indicator for the position of the "element" in a list.
// // Arrays start at 0 index for the first item, 1 for the second item and 2 for the 3rd item
// console.log(graphData[1]);

// // Since the first element/item in the array is an object, we can use dot notation to access it's properties
// console.log(graphData[1].name);
// console.log(graphData);

// // We can also add elements to arrays using the array method push.
// graphData.push(myPost);
// console.log(graphData);

// ================================
// end of dummy data to comment out


// miniactivity
// for loop
// for(let i = 0; i < graphData.length; i++){
// console.log(graphData[i]);
// console.log(graphData[i].name);
// console.log(graphData[i].queryUrl);
// console.log(graphData[i].volume);
// }
