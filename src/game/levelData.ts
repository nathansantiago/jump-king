import {
	PLAYER_HEIGHT,
	PLAYER_SPAWN_X,
	PLAYER_SPAWN_Y,
	PLAYER_WIDTH,
	VIEWPORT_HEIGHT,
	VIEWPORT_WIDTH,
} from "./constants";
import type { GameState, Platform } from "./types";

const wallThickness = 20;

const makePlatform = (
	id: string,
	x: number,
	y: number,
	width: number,
	height: number,
): Platform => ({ id, x, y, width, height });

export const platforms: Platform[] = [
	// Side walls are explicit colliders so we can test horizontal blocking.
	makePlatform("left-wall", -wallThickness, -3000, wallThickness, 5000),
	makePlatform("right-wall", VIEWPORT_WIDTH, -3000, wallThickness, 5000),

	// Ground floor and stair-like climb sequence.
	makePlatform("ground", 0, 684, VIEWPORT_WIDTH, 36),
	makePlatform("p1", 150, 610, 120, 16),
	makePlatform("p2", 300, 540, 100, 16),
	makePlatform("p3", 150, 470, 112, 16),
	makePlatform("p4", 300, 400, 130, 16),
	makePlatform("p5", 150, 332, 110, 16),
	makePlatform("p6", 300, 260, 100, 16),
	makePlatform("p7", 150, 184, 100, 16),
	makePlatform("p8", 300, 120, 110, 16),
	makePlatform("p9", 150, 52, 90, 16),
	makePlatform("p10", 300, -20, 120, 16),
	makePlatform("p11", 150, -92, 95, 16),
	makePlatform("p12", 300, -165, 90, 16),
	makePlatform("p13", 150, -248, 140, 16),
	makePlatform("p14", 300, -332, 130, 16),
	makePlatform("p15", 150, -430, 100, 16),
	makePlatform("p16", 300, -520, 110, 16),
	makePlatform("p17", 150, -610, 110, 16),
	makePlatform("p18", 300, -700, 120, 16),
	makePlatform("p19", 150, -780, 110, 16),
	makePlatform("p20", 300, -870, 100, 16),
	makePlatform("p21", 150, -960, 120, 16),
	makePlatform("p22", 300, -1060, 120, 16),
	makePlatform("p23", 150, -1160, 90, 16),
	makePlatform("p24", 300, -1260, 90, 16),
	makePlatform("p25", 150, -1360, 115, 16),
	makePlatform("p26", 300, -1465, 100, 16),
	makePlatform("p27", 150, -1570, 100, 16),
	makePlatform("p28", 300, -1680, 120, 16),
];

export const createInitialGameState = (): GameState => ({
	player: {
		x: PLAYER_SPAWN_X,
		y: PLAYER_SPAWN_Y - PLAYER_HEIGHT,
		width: PLAYER_WIDTH,
		height: PLAYER_HEIGHT,
		vx: 0,
		vy: 0,
		grounded: false,
	},
	platforms,
	cameraZone: 0,
	cameraY: 0,
});

export const deriveCameraZone = (playerY: number): number => {
	// World Y grows downward; climbing upward means playerY gets smaller.
	const climbed = PLAYER_SPAWN_Y - playerY;
	return Math.max(0, Math.floor(climbed / VIEWPORT_HEIGHT));
};
