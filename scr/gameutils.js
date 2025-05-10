


function keyPressed() {
	if (key == "w") playerL.kup = true;
	else if (key == "s") playerL.kdown = true;
	else if (keyCode == UP_ARROW) playerR.kup = true;
	else if (keyCode == DOWN_ARROW) playerR.kdown = true;

	else if (key == "p") pause = !pause;
	else if (key == "r") resetGame();

	else if (key == " " || keyCode == ENTER) {
		state = "playing";
		resetGame();
	}
}

function keyReleased() {
	if (key == "w") playerL.kup = false;
	else if (key == "s") playerL.kdown = false;
	else if (keyCode == UP_ARROW) playerR.kup = false;
	else if (keyCode == DOWN_ARROW) playerR.kdown = false;
}


function windowResized() {
	resizeCanvas(windowWidth, windowHeight);
}

document.oncontextmenu = function () {
	return false;
}