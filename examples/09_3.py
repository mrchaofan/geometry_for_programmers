def side(a, b, p):
    dx, dy = b[0] - a[0], b[1] - a[1]
    return dx * (p[1] - a[1]) - dy * (p[0] - a[0])

def inside(a, b, c, p):
    if side(a, b, c) == 0:
        return False
    signs = side(a, b, p), side(b, c, p), side(c, a, p)
    return min(signs) >= 0 or max(signs) <= 0

triangle = (0, 0), (4, 0), (1, 3)
for p in [(2, 1), (4, 2), (2, 0)]:
    print(inside(*triangle, p))
