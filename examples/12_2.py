from itertools import product

box = set(product(range(7), repeat=3))
metal = set(product(range(1, 6), repeat=3))
metal -= {(2, 2, z) for z in range(1, 6)}
metal.remove((4, 4, 3))
air = box - metal
outside = {(0, 0, 0)}
stack = list(outside)
while stack:
    p = stack.pop()
    for axis in range(3):
        for step in (-1, 1):
            q = list(p)
            q[axis] += step
            q = tuple(q)
            if q in air and q not in outside:
                outside.add(q)
                stack.append(q)
cavities = air - outside
filled = metal | cavities
print(cavities, len(filled))
