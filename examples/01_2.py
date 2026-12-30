def to_map(point, offset, scale):
    if scale <= 0:
        raise ValueError("这里要求正的缩放倍数")
    x, y = point
    ox, oy = offset
    return ((x - ox) / scale, (y - oy) / scale)

x, y = to_map((132, 96), (20, 20), 2)
print((x, y), (x - 50)**2 + (y - 30)**2 <= 10**2)
