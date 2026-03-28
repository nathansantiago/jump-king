import type { AABB, Platform, PlayerState } from "./types";

export const intersects = (a: AABB, b: AABB): boolean =>
	a.x < b.x + b.width &&
	a.x + a.width > b.x &&
	a.y < b.y + b.height &&
	a.y + a.height > b.y;

const playerAsAabb = (player: PlayerState): AABB => ({
	x: player.x,
	y: player.y,
	width: player.width,
	height: player.height,
});

export const resolveHorizontalCollisions = (
	player: PlayerState,
	colliders: Platform[],
): void => {
	for (const collider of colliders) {
		if (!intersects(playerAsAabb(player), collider)) {
			continue;
		}

		if (player.vx > 0) {
			player.x = collider.x - player.width;
			player.vx = 0;
		} else if (player.vx < 0) {
			player.x = collider.x + collider.width;
			player.vx = 0;
		}
	}
};

export const resolveVerticalCollisions = (
	player: PlayerState,
	colliders: Platform[],
): void => {
	player.grounded = false;

	for (const collider of colliders) {
		if (!intersects(playerAsAabb(player), collider)) {
			continue;
		}

		if (player.vy > 0) {
			player.y = collider.y - player.height;
			player.vy = 0;
			player.grounded = true;
		} else if (player.vy < 0) {
			player.y = collider.y + collider.height;
			player.vy = 0;
		}
	}
};
