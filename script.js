/* ===== MOTD HOLIDAY SNOW EFFECT ===== */
/*
var particleCount = 300;
var particleMax = 1000;
var sky = document.querySelector(".sky");
var canvas = document.createElement("canvas");
var ctx = canvas.getContext("2d");
var width = sky.clientWidth;
var height = sky.clientHeight;
var lastWidth = width;
var i = 0;
var active = false;
var snowflakes = [];
var snowflake;
var reduceMotion =
	window.matchMedia &&
	window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Set here, not in the stylesheet, so the canvas can never end up in the page flow
// (even if the CSS is cached or not loaded yet). In the flow it makes the page taller,
// which resizes the canvas, which makes the page taller again, forever.
canvas.style.position = "absolute";
canvas.style.top = canvas.style.left = "0";
canvas.style.pointerEvents = "none"; // let clicks and hovers reach the buttons and links

var Snowflake = function () {
	this.x = 0;
	this.y = 0;
	this.vy = 0;
	this.vx = 0;
	this.r = 0;

	this.reset();
};

Snowflake.prototype.reset = function () {
	this.x = Math.random() * width;
	this.y = Math.random() * -height;
	this.vy = 1 + Math.random() * 3;
	this.vx = 0.5 - Math.random();
	this.r = 1 + Math.random() * 2;
	this.o = 0.5 + Math.random() * 0.5;
};

function generateSnowFlakes() {
	snowflakes = [];
	for (i = 0; i < particleMax; i++) {
		snowflake = new Snowflake();
		snowflake.reset();
		snowflakes.push(snowflake);
	}
}

generateSnowFlakes();

function update() {
	ctx.clearRect(0, 0, width, height);

	if (!active) {
		return;
	}

	for (i = 0; i < particleCount; i++) {
		snowflake = snowflakes[i];
		snowflake.y += snowflake.vy;
		snowflake.x += snowflake.vx;

		ctx.globalAlpha = snowflake.o;
		ctx.beginPath();
		ctx.arc(snowflake.x, snowflake.y, snowflake.r, 0, Math.PI * 2, false);
		ctx.closePath();
		ctx.fill();

		if (snowflake.y > height) {
			snowflake.reset();
		}
	}

	requestAnimFrame(update);
}

function onResize() {
	width = sky.clientWidth;
	height = sky.clientHeight;
	canvas.width = width;
	canvas.height = height;
	ctx.fillStyle = "#FFF";

	// keep the flakes spread across the full width when the page size changes
	if (lastWidth > 0 && width > 0 && width !== lastWidth) {
		for (var j = 0; j < snowflakes.length; j++) {
			snowflakes[j].x = (snowflakes[j].x * width) / lastWidth;
		}
	}
	lastWidth = width;

	var wasActive = active;
	// no snow on narrow screens, or for people who ask their device for less motion
	active = width > 600 && !reduceMotion;

	if (!wasActive && active) {
		requestAnimFrame(update);
	}
}

// shim layer with setTimeout fallback
window.requestAnimFrame = (function () {
	return (
		window.requestAnimationFrame ||
		window.webkitRequestAnimationFrame ||
		window.mozRequestAnimationFrame ||
		function (callback) {
			window.setTimeout(callback, 1000 / 60);
		}
	);
})();

onResize();
window.addEventListener("resize", onResize, false);

// images and fonts change the page height after the script runs, so watch the page itself
if (window.ResizeObserver) {
	new ResizeObserver(onResize).observe(sky);
}

sky.appendChild(canvas);
*/
