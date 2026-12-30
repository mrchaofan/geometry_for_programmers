def field(p):
    x, y, z = p
    return x + 2*y + 3*z - 0.6

def crossing(a, b):
    fa, fb = field(a), field(b)
    if fa * fb >= 0:
        raise ValueError("此例要求两个端点严格异号")
    t = fa / (fa - fb)
    return tuple(round(x + t*(y-x), 5) for x, y in zip(a, b))

origin = (0, 0, 0)
for corner in [(1, 0, 0), (0, 1, 0), (0, 0, 1)]:
    print(crossing(origin, corner))
