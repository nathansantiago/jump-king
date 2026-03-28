export interface AABB {
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface Platform extends AABB {
	id: string;
}

export interface PlayerState extends AABB {
	vx: number;
	vy: number;
	grounded: boolean;
}

export interface InputState {
	left: boolean;
	right: boolean;
	jump: boolean;
	jumpPressed: boolean;
}

export interface GameState {
	player: PlayerState;
	platforms: Platform[];
	cameraZone: number;
	cameraY: number;
}
