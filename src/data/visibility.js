const hiddenIds = new Set(['os', 'drones', 'robotics'])

export const isVisible = (id) => !hiddenIds.has(id)
