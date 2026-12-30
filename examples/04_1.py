def mul(a, b):
    return [[sum(x*y for x, y in zip(row, col)) for col in zip(*b)]
            for row in a]

def apply(h, point):
    x, y = point
    (u,), (v,), (w,) = mul(h, [[x], [y], [1]])
    if w == 0:
        raise ValueError("结果在无穷远处")
    return u / w, v / w

T = [[1, 0, 2], [0, 1, 0], [0, 0, 1]]
R = [[0, -1, 0], [1, 0, 0], [0, 0, 1]]
print(apply(mul(R, T), (2, 1)))  # (-1.0, 4.0)
print(apply(mul(T, R), (2, 1)))  # (1.0, 2.0)
