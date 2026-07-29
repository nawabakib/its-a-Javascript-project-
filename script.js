let url = "https://dog.ceo/api/breeds/image/random";
let btn = document.querySelector("button")
btn.addEventListener("click",async ()=>{
	let country = document.querySelector("input").value;
	console.log("country")
	getCollege(country);
})
async function getCollege(country) {
	try{
		let res = await axios.get(url+country);
		return res.data;
	
	}catch(e){
		console.log("error",e);
		return [];
	
	};
}