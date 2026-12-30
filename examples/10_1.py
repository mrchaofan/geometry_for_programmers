from math import hypot

def panel(x, y):
    qx, qy = abs(x) - 6, abs(y) - 4
    outside = hypot(max(qx, 0), max(qy, 0))
    inside = min(max(qx, qy), 0)
    return outside + inside

for p in [(2, 3), (8, 0), (9, 8), (-6, -4)]:
    print(p, panel(*p))
