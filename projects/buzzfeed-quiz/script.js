const ploverm = new Audio("plover.mp3");
const falconm = new Audio("eagle.mp3");
const pigeonm = new Audio("pigeon.mp3");
const owlm = new Audio("owl.mp3");
const ravenm = new Audio("raven.mp3");

function getResults() {

	const header = document.getElementById("header")
	const paragraph = document.getElementById("paragraph")
	const image = document.getElementById("image")

	let plover = 0;
	let owl = 0;
	let falcon = 0;
	let pigeon = 0;

	let swim = document.getElementById('swim');
	if(swim.checked) { // if filled in
		console.log("The user chose swimming");
		plover = plover + 1;

	}

	let hike = document.getElementById('hike');
	if(hike.checked) {
		console.log("The user chose hiking");
		owl = owl + 1;
	}

	let wing = document.getElementById('wing');
	if(wing.checked) {
		console.log("The user chose wingsuiting");
		falcon = falcon + 1;
	}

    let hang = document.getElementById('hanging');
	if(hang.checked) {
		console.log("The user chose hanging out with friends");
		pigeon = pigeon + 1;
	}

	let black = document.getElementById('black');
	if(black.checked) { // if filled in
		console.log("The user chose black");
		falcon = falcon + 1;
	}

	let blue = document.getElementById('blue');
	if(blue.checked) {
		console.log("The user chose blue");
		plover = plover + 1;
	}

	let green = document.getElementById('green');
	if(green.checked) {
		console.log("The user chose green");
		owl = owl + 1;
	}

    let purple = document.getElementById('purple');
	if(purple.checked) {
		console.log("The user chose purple");
		pigeon = pigeon + 1;
	}

	let biology = document.getElementById('biology');
	if(biology.checked) { // if filled in
		console.log("The user chose biology");
		owl = owl + 1;
	}

	let aerospace = document.getElementById('aerospace');
	if(aerospace.checked) {
		console.log("The user chose aerospace engineering");
		falcon = falcon + 1;
	}

	let medicine = document.getElementById('medicine');
	if(medicine.checked) {
		console.log("The user chose medicine");
		pigeon = pigeon + 1;
	}

    let oceanography = document.getElementById('oceanography');
	if(oceanography.checked) {
		console.log("The user chose oceanography");
		plover = plover + 1;
	}

	let ocean = document.getElementById('ocean');
	if(ocean.checked) { // if filled in
		console.log("The user chose ocean");
		plover = plover + 1;
	}

	let mountains = document.getElementById('mountains');
	if(mountains.checked) {
		console.log("The user chose mountains");
		falcon = falcon + 1;
	}

	let forests = document.getElementById('forests');
	if(forests.checked) {
		console.log("The user chose the forests");
		owl = owl + 1;
	}

    let city = document.getElementById('city');
	if(city.checked) {
		console.log("The user chose the city");
		pigeon = pigeon + 1;
	}

	let iron = document.getElementById('iron');
	if(iron.checked) { // if filled in
		console.log("The user chose iron sharpens iron");
		falcon = falcon + 1;
	}

	let loyalty = document.getElementById('loyalty');
	if(loyalty.checked) {
		console.log("The user chose loyalty");
		owl = owl + 1;
	}

	let camraderie = document.getElementById('camraderie');
	if(camraderie.checked) {
		console.log("The user chose camraderie");
		pigeon = pigeon + 1;
	}

    let helpful = document.getElementById('helpful');
	if(helpful.checked) {
		console.log("The user chose helpfulness");
		plover = plover + 1;
	}

	console.log("Plover Score: " + plover);
	console.log("Owl Score: " + owl);
	console.log("Falcon Score: " + falcon);
	console.log("Pigeon Score: " + pigeon);

	if (plover > pigeon && plover > falcon && plover > owl) {
		console.log("You are a piping plover!");
		header.textContent = "You are a Piping Plover!"
		paragraph.textContent = "You most enjoy being in and around the water, or doing water related activities!"
		image.src = "https://media.audubon.org/nas_birdapi_hero/web_piping-plover_apa_2016-a1_1123_1_piping-plover_lorraine_minns_kk.jpg"
		ploverm.play()
        falconm.pause()
		owlm.pause()
		pigeonm.pause()
		ravenm.pause()
        falconm.currentTime = 0;
		owlm.currentTime = 0;
		pigeonm.currentTime = 0;
		ravenm.currentTime = 0;
		document.body.style.backgroundColor = "#0096FF"
		document.getElementById("header").style.color = "lightblue"
		document.getElementById("paragraph").style.color = "lightblue"

		
	}

	else if (owl > plover && owl > pigeon && owl > falcon) {
		console.log("You are a barn owl!");
		header.textContent = "You are a Barn Owl!"
		paragraph.textContent = "You most enjoy being in and around the forest, or doing outdoors-related activities!"
		image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRdWi3_ixLdJ-KJJ2gUKDdftoQD80VecH0wjeGLJgn-r7F1OLosea9iTM&s=10"
		owlm.play()
        falconm.pause()
		falconm.pause()
		pigeonm.pause()
		ravenm.pause()
        falconm.currentTime = 0;
		ploverm.currentTime = 0;
		pigeonm.currentTime = 0;
		ravenm.currentTime = 0;
		document.body.style.backgroundColor = "lightgreen"
		document.getElementById("header").style.color = "darkgreen"
		document.getElementById("paragraph").style.color = "darkgreen"

	}
	
	else if (falcon > plover && falcon > pigeon && falcon > owl) {
		console.log("You are a peregrine falcon!");
		header.textContent = "You are a Peregrine Falcon!"
		paragraph.textContent = "Moving stealthily and improving yourself are common goals! You like your speed, too."
		image.src = "https://upload.wikimedia.org/wikipedia/commons/9/9c/Falco_peregrinus_m_Humber_Bay_Park_Toronto.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
		falconm.play()
        ploverm.pause()
		owlm.pause()
		pigeonm.pause()
		ravenm.pause()
        ploverm.currentTime = 0;
		owlm.currentTime = 0;
		pigeonm.currentTime = 0;
		ravenm.currentTime = 0;
		document.body.style.backgroundColor = "lightblue"
		document.getElementById("header").style.color = "darkblue"
		document.getElementById("paragraph").style.color = "darkblue"
	}

	else if (pigeon > plover && pigeon > falcon && pigeon > owl) {
		console.log("You are a pigeon!");
		header.textContent = "You are a Pigeon!"
		paragraph.textContent = "This isn't something to be ashamed of! You appreciate company and being in public."
		image.src = "https://travisaudubon.org/home/wp-content/uploads/2024/09/Rock-pigeon.png"
		pigeonm.play()
        falconm.pause()
		owlm.pause()
		ploverm.pause()
		ravenm.pause()
        falconm.currentTime = 0;
		owlm.currentTime = 0;
		ploverm.currentTime = 0;
		ravenm.currentTime = 0;
		document.body.style.backgroundColor = "purple"
		document.getElementById("header").style.color = "pink"
		document.getElementById("paragraph").style.color = "pink"

	}

	else {
		console.log("You are a jack of all trades - the crow!");
		header.textContent = "You are a Raven!"
		paragraph.textContent = "You couldn't decide on one ability, so you chose all of them! Master of none, you enjoy a little of everything."
		image.src = "https://base-prod.rspb-prod.magnolia-platform.com/.imaging/focalpoint/landscape16to9/_WIDTH_x_HEIGHT_/dam/jcr:e1c27e59-faa7-4417-95a2-d4eed62608d5/628026569-Species-Raven-on-ground_1.jpg"
		ravenm.play()
        falconm.pause()
		owlm.pause()
		pigeonm.pause()
		ploverm.pause()
        falconm.currentTime = 0;
		owlm.currentTime = 0;
		pigeonm.currentTime = 0;
		ploverm.currentTime = 0;
		document.body.style.backgroundColor = "darkgrey"
		document.getElementById("header").style.color = "black"
		document.getElementById("paragraph").style.color = "black"

	}




	




}
