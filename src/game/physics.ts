import {
	GRAVITY,
	JUMP_VELOCITY,
	MAX_FALL_SPEED,
	MOVE_SPEED,
	VIEWPORT_HEIGHT,
} from "./constants";
import {
	resolveHorizontalCollisions,
	resolveVerticalCollisions,
} from "./collision";
import { deriveCameraZone } from "./levelData";
import type { GameState, InputState } from "./types";

export const stepGame = (
	game: GameState,
	input: InputState,
	dt: number,
): void => {
	const player = game.player;

	// Horizontal movement is intentional and immediate, not momentum-driven.
	if (input.left === input.right) {
		player.vx = 0;
	} else {
		player.vx = input.left ? -MOVE_SPEED : MOVE_SPEED;
	}

	if (input.jumpPressed && player.grounded) {
		player.vy = -JUMP_VELOCITY;
		player.grounded = false;
	}

	player.vy = Math.min(player.vy + GRAVITY * dt, MAX_FALL_SPEED);

	// Resolve per-axis so side blocking and floor landing remain stable.
	player.x += player.vx * dt;
	resolveHorizontalCollisions(player, game.platforms);

	player.y += player.vy * dt;
	resolveVerticalCollisions(player, game.platforms);

	game.cameraZone = deriveCameraZone(player.y);
	// Camera snaps in exact viewport-sized steps rather than smooth interpolation.
	game.cameraY = -game.cameraZone * VIEWPORT_HEIGHT;
};
