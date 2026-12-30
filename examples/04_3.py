def inside(a, b, c, p):
    x1, y1 = b[0]-a[0], b[1]-a[1]
    x2, y2 = c[0]-a[0], c[1]-a[1]
    x, y = p[0]-a[0], p[1]-a[1]
    det = x1*y2 - y1*x2
    if det == 0:
        raise ValueError("三角形已退化")
    s = (x*y2 - y*x2) / det
    t = (x1*y - y1*x) / det
    return s, t, min(s, t, 1-s-t) >= 0

print(inside((0, 0), (8, 2), (2, 6), (3, 3.5)))
# (0.25, 0.5, True)
