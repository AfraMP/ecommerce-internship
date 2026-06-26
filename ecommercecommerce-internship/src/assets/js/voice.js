
	
	function heey() {
	var ar = document.getElementsByTagName("i")[1];
	var abcr = document.getElementsByClassName("he")[0];
	const searchForm = document.querySelector("#search-form");
	const searchFormInput = document.querySelector("input");
	const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
	if(SpeechRecognition) {
	console.log("Your browser supports speech recognition");
	
		const micBtn = document.querySelector(".filterbtn");
	const micIcon = document.querySelector(".filterbtn i");
	const recognition = new SpeechRecognition();
	
    micBtn.addEventListener("click", micBtnClick);
	function micBtnClick(){
		if(micIcon.classList.contains("fa-microphone")) {
			ar.className="fas fa-microphone-slash";ar.className="fas fa-microphone-slash";
			recognition.start();
		}
		else {
			 
			recognition.stop();
		}
	}
	recognition.addEventListener("start", startSpeechRecognition);
	function startSpeechRecognition() {
		ar.className="fas fa-microphone-slash"; 
		console.log("SpeechRecognition active");
		
	}
	recognition.addEventListener("end", endSpeechRecognition);
	function endSpeechRecognition() {
		ar.className="fas fa-microphone";
		console.log("SpeechRecognition lost");
		}
		recognition.addEventListener("result", resultOfSpeechRecognition);
		function resultOfSpeechRecognition(event) {
		const transcript = event.results[0][0].transcript;
		searchFormInput.value = transcript;
        abcr.innerHTML=searchFormInput.value;
        function a() {
            alert(abcr.innerText);
        }
	}
	}
	else {
	console.log("Error");
	}
 
}

