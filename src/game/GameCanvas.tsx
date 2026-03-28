import { Circle, Group, Layer, Line, Rect, Stage, Text } from 'react-konva'
import { VIEWPORT_HEIGHT, VIEWPORT_WIDTH } from './constants'
import { useGameLoop } from './useGameLoop'
import type { Platform } from './types'

const renderBackgroundForZone = (zone: number) => {
  const wrapped = zone % 3

  if (wrapped === 0) {
    return (
      <Group>
        <Rect x={0} y={0} width={VIEWPORT_WIDTH} height={VIEWPORT_HEIGHT} fill="#0d1b2a" />
        <Rect x={0} y={VIEWPORT_HEIGHT * 0.58} width={VIEWPORT_WIDTH} height={VIEWPORT_HEIGHT * 0.42} fill="#132a13" />
        <Circle x={76} y={100} radius={46} fill="#415a77" opacity={0.55} />
        <Line points={[0, 520, 70, 430, 130, 520]} closed fill="#1b4332" />
        <Line points={[120, 520, 200, 390, 280, 520]} closed fill="#2d6a4f" />
        <Line points={[250, 520, 340, 420, 440, 520]} closed fill="#1b4332" />
      </Group>
    )
  }

  if (wrapped === 1) {
    return (
      <Group>
        <Rect x={0} y={0} width={VIEWPORT_WIDTH} height={VIEWPORT_HEIGHT} fill="#243b4a" />
        <Rect x={0} y={VIEWPORT_HEIGHT * 0.62} width={VIEWPORT_WIDTH} height={VIEWPORT_HEIGHT * 0.38} fill="#4a5759" />
        <Line points={[0, 490, 95, 350, 185, 505]} closed fill="#6c757d" />
        <Line points={[145, 525, 250, 335, 360, 525]} closed fill="#808b96" />
        <Line points={[320, 550, 405, 420, 480, 550]} closed fill="#6c757d" />
        <Rect x={30} y={118} width={150} height={14} fill="#9ea3b0" opacity={0.35} />
      </Group>
    )
  }

  return (
    <Group>
      <Rect x={0} y={0} width={VIEWPORT_WIDTH} height={VIEWPORT_HEIGHT} fill="#dbe7f1" />
      <Rect x={0} y={VIEWPORT_HEIGHT * 0.62} width={VIEWPORT_WIDTH} height={VIEWPORT_HEIGHT * 0.38} fill="#adb5bd" />
      <Circle x={90} y={120} radius={44} fill="#f8f9fa" opacity={0.7} />
      <Line points={[0, 560, 125, 450, 220, 560]} closed fill="#ced4da" />
      <Line points={[170, 590, 295, 430, 430, 590]} closed fill="#dee2e6" />
      <Rect x={300} y={100} width={125} height={16} fill="#ffffff" opacity={0.45} />
    </Group>
  )
}

const getVisiblePlatforms = (
  platforms: Platform[],
  cameraY: number,
): Platform[] => {
  const minY = cameraY - 100
  const maxY = cameraY + VIEWPORT_HEIGHT + 100

  return platforms.filter((platform) => {
    const platformBottom = platform.y + platform.height
    return platformBottom >= minY && platform.y <= maxY
  })
}

export const GameCanvas = () => {
  const game = useGameLoop()
  const { player, cameraY, cameraZone } = game

  return (
    <div className="game-shell">
      <Stage width={VIEWPORT_WIDTH} height={VIEWPORT_HEIGHT} className="game-stage">
        <Layer>{renderBackgroundForZone(cameraZone)}</Layer>

        <Layer>
          {getVisiblePlatforms(game.platforms, cameraY).map((platform) => (
            <Rect
              key={platform.id}
              x={platform.x}
              y={platform.y - cameraY}
              width={platform.width}
              height={platform.height}
              fill={platform.id.includes('wall') ? '#344e41' : '#7f5539'}
              stroke="#2d1e12"
              strokeWidth={1}
            />
          ))}
        </Layer>

        <Layer>
          <Rect
            x={player.x}
            y={player.y - cameraY}
            width={player.width}
            height={player.height}
            cornerRadius={6}
            fill="#f77f00"
            stroke="#d62828"
            strokeWidth={2}
          />
        </Layer>

        <Layer>
          <Text
            x={10}
            y={10}
            text={[
              `player: (${player.x.toFixed(1)}, ${player.y.toFixed(1)})`,
              `velocity: (${player.vx.toFixed(1)}, ${player.vy.toFixed(1)})`,
              `grounded: ${String(player.grounded)}`,
              `zone: ${cameraZone}`,
              `cameraY: ${cameraY.toFixed(1)}`,
            ].join('\n')}
            fontFamily="Consolas, monospace"
            fontSize={15}
            fill="#fefae0"
            stroke="#283618"
            strokeWidth={0.25}
          />
        </Layer>
      </Stage>
    </div>
  )
}
