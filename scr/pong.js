const player_len = 25;
const player_width = 5;

const colors = {
	white: '#ffffff',
	black: '#000800',
	red: '#ff0000',
	green: '#008000',
	pink: '#ffc0cb',
	purpule: '#880888',
	yellow: '#ffff00',
	blue: '#0000ff',
	cien: '#00ffff',
	orange: '#ffa500'
}
const cL = colors.white,
	cR = colors.pink,
	cB = colors.red;


let playerL = { y: -12.5, kup: false, kdown: false, v: 2 };
let playerR = { y: -12.5, kup: false, kdown: false, v: 2 };
let bola;

let pause = false;
let start_time = 0;

let partidas = 0;
let puntA = 0;
let puntB = 0;

let state = "playing";

let bolaB = [];

function setup() {
	createCanvas(windowWidth, windowHeight);
	for (let i = 0; i < 1000; i++)
		bolaB.push(new Bola());
	resetPosition();
}

function draw() {
	stroke(255);
	strokeWeight(8);
	fill(40);
	rect(0, 0, width, height);

	translate(width / 2, height / 2);
	scale(height / 100, -(height / 100));

	if (state == "playing") {
		strokeWeight(400 / height);
		stroke(255);
		fill(40);
		ellipse(0, 0, 20);
		line(0, 100, 0, -100);

		stroke(0);
		strokeWeight(100 / height);

		let timer = (performance.now() - start_time) / 1000;

		if (!pause) {
			if (timer > 3) {
				bola.move();
				// for (let i = 0; i < bolaB.length; i++)
				// 	bolaB[i].move();
			}
			movePlayer(playerL);
			movePlayer(playerR);
		}
		noStroke();
		fill(cL);
		rect(-50, playerL.y, -player_width, player_len);

		fill(cR);
		rect(50, playerR.y, player_width, player_len);

		// for (let i = 0; i < bolaB.length; i++) {
		// 	fill(255);
		// 	ellipse(bolaB[i].pos.x, bolaB[i].pos.y, bolaB[i].r * 2);
		// }
		fill(random(100, 255), random(100, 255), random(100, 255));

		ellipse(bola.pos.x, bola.pos.y, bola.r * 2);
		if (timer < 3) {
			push();
			strokeWeight(400 / height);
			stroke(255);
			fill(40);
			ellipse(0, 0, 20);
			scale(1, -1);

			textSize(15);
			textAlign(CENTER, CENTER);
			fill(255);

			text(Math.ceil(3 - timer), 0, 1.5);
			pop();
		}

		test_point();

	} else if (state == "game over") {

		stroke(255);
		strokeWeight(9);
		fill(40);
		textSize(12);

		push();

		scale(1, -1);

		fill(colors.red);
		textAlign(CENTER, CENTER);
		text("Game Over", 0, -20);

		noStroke();

		fill(cL);
		rect(-100, 1, 90, 8);
		fill(cR);
		rect(100, 1, -90, 8);

		textSize(6);

		fill(cL);
		text(puntA < puntB ? "Winer" : "Loser", 55, 5)
		fill(cR);
		text(puntA > puntB ? "Winer" : "Loser", -55, 5);


		fill(255);
		textSize(6);
		text(puntA + "  -  " + puntB, 0, 5)

		pop();

		if (mouseIsPressed) {
			state = "playing";
			resetGame();
		}
	}
}

function movePlayer(player) {
	let vy = 0;
	if (player.kup) vy += player.v;
	if (player.kdown) vy -= player.v;
	player.y += vy;

	// player limit
	const borde_len = 500 / height;
	if (player.y < -50 + borde_len) player.y = -50 + borde_len;
	else if (player.y > 50 - borde_len - player_len) player.y = 50 - player_len - borde_len;
}