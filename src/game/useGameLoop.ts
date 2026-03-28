import { useEffect, useRef, useState } from "react";
import { FIXED_TIMESTEP, MAX_FRAME_DELTA } from "./constants";
import { createInitialGameState } from "./levelData";
import { stepGame } from "./physics";
import type { GameState, InputState } from "./types";

const createInitialInputState = (): InputState => ({
	left: false,
	right: false,
	jump: false,
	jumpPressed: false,
});

export const useGameLoop = (): GameState => {
	const gameRef = useRef<GameState>(createInitialGameState());
	const inputRef = useRef<InputState>(createInitialInputState());
	const [, setTick] = useState(0);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent): void => {
			switch (event.code) {
				case "ArrowLeft":
				case "KeyA":
					event.preventDefault();
					inputRef.current.left = true;
					break;
				case "ArrowRight":
				case "KeyD":
					event.preventDefault();
					inputRef.current.right = true;
					break;
				case "ArrowUp":
				case "KeyW":
				case "Space":
					event.preventDefault();
					if (!inputRef.current.jump) {
						inputRef.current.jumpPressed = true;
					}
					inputRef.current.jump = true;
					break;
				default:
					break;
			}
		};

		const onKeyUp = (event: KeyboardEvent): void => {
			switch (event.code) {
				case "ArrowLeft":
				case "KeyA":
					event.preventDefault();
					inputRef.current.left = false;
					break;
				case "ArrowRight":
				case "KeyD":
					event.preventDefault();
					inputRef.current.right = false;
					break;
				case "ArrowUp":
				case "KeyW":
				case "Space":
					event.preventDefault();
					inputRef.current.jump = false;
					break;
				default:
					break;
			}
		};

		window.addEventListener("keydown", onKeyDown);
		window.addEventListener("keyup", onKeyUp);

		let rafId = 0;
		let lastTime = performance.now();
		let accumulator = 0;

		const frame = (now: number): void => {
			const frameDelta = Math.min((now - lastTime) / 1000, MAX_FRAME_DELTA);
			lastTime = now;
			accumulator += frameDelta;

			// Fixed-size simulation steps keep movement deterministic and tunable.
			while (accumulator >= FIXED_TIMESTEP) {
				stepGame(gameRef.current, inputRef.current, FIXED_TIMESTEP);
				inputRef.current.jumpPressed = false;
				accumulator -= FIXED_TIMESTEP;
			}

			setTick((tick) => tick + 1);
			rafId = requestAnimationFrame(frame);
		};

		rafId = requestAnimationFrame(frame);

		return () => {
			window.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("keyup", onKeyUp);
			cancelAnimationFrame(rafId);
		};
	}, []);

	return gameRef.current;
};
