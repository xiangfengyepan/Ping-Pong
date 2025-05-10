function test_point() {
	if(bola.pos.x > 100 ){
		puntA += 1;
		player_score();
	}
	if(bola.pos.x < -100){
		puntB += 1;
		player_score();
	}
}


function player_score() {
	console.log(puntA, puntB);	
	
	partidas += 1;
	if (partidas == 5) gameOver();
	else resetPosition();
}

function resetPosition() {
	playerL.y = -player_len/2;
    playerR.y = -player_len/2;
	bola = new Bola();
	for (let i = 0; i < bolaB.length; i++)
		bolaB[i] = new Bola();
	start_time = performance.now();

	if (getCookie("revotes") < rebotes) setCookie("revotes", rebotes);
	rebotes = 0;
}

function resetGame() {
	resetPosition();
	partidas = 0;
	puntA = 0;
	puntB = 0;
}

function gameOver() {
	state = "game over";
}
