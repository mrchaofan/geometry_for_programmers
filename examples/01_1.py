def hit(point, center, radius):
    if radius < 0:
        raise ValueError("半径不能为负")
    x, y = point
    cx, cy = center
    return (x - cx)**2 + (y - cy)**2 <= radius**2

print(hit((132, 96), (120, 80), 20))
print(hit((138, 98), (120, 80), 20))
