from math import sqrt

def measure(a, b, c):
    def edge2(p, q):
        return (p[0] - q[0])**2 + (p[1] - q[1])**2

    ux, uy = b[0] - a[0], b[1] - a[1]
    vx, vy = c[0] - a[0], c[1] - a[1]
    area = abs(ux * vy - uy * vx) / 2
    total = edge2(a, b) + edge2(b, c) + edge2(c, a)
    quality = 4 * sqrt(3) * area / total if total else 0.0
    return area, quality

points = [(1, 1), (5, 1), (1, 4)]
moved = [(x + 2, y + 1) for x, y in points]
for tri in (points, moved, [(0, 0), (120, 0), (0, 0.1)]):
    area, q = measure(*tri)
    print(f"{area:.1f}  {q:.4f}")
