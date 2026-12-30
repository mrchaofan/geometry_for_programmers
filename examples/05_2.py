from math import pi, sin, cos, dist

length = 4 + 2 * pi

def route(s):
    if not 0 <= s <= length:
        raise ValueError("路程超出范围")
    if s < 2:
        return s, 0
    if s < 2 + pi:
        a = (s - 2) / 2
        return 2 + 2 * sin(a), 2 - 2 * cos(a)
    if s < 2 + 2 * pi:
        b = (s - 2 - pi) / 2
        return 6 - 2 * cos(b), 2 + 2 * sin(b)
    return 6 + (s - 2 - 2 * pi), 4

for s in [0, 2, 2 + pi, 2 + 2 * pi, length]:
    print(tuple(round(v, 6) for v in route(s)))

h = 1e-5
for s in [2, 2 + pi, 2 + 2 * pi]:
    left = [(x - y) / h for x, y in zip(route(s), route(s - h))]
    right = [(x - y) / h for x, y in zip(route(s + h), route(s))]
    assert dist(left, right) < 1e-4
