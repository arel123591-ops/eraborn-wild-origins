# Graphics 2.2 – Environments & Architecture

Base: Graphics 2.1. Rendering-only changes; no collision, mission or character logic intentionally modified.

- Colosseum stone, brick and floor relief
- Roman texture filtering
- World-space masonry and rock weathering
- Defined GLSL ground blend (reversed smoothstep fix)
- Natural terrain reflection balance
- Preserve storm and night atmospheric depth
- Release replaced procedural sky resources
- Release replaced cloud geometry and material
- Urban polished stone differentiation
- Urban window reflections
- Roof surface relief
- Time-travel precinct wall relief

Existing textures reused; no new geometry or external dependencies. Bump maps add shader sampling cost. Runtime visual, shader compilation and device FPS tests remain outstanding.
