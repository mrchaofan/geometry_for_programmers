def interpolate(xs, ys, t):
    if not xs or len(xs) != len(ys) or len(set(xs)) != len(xs):
        raise ValueError("样本需成对，时间不能为空或重复")
    total = 0.0
    for i, xi in enumerate(xs):
        weight = 1.0
        for j, xj in enumerate(xs):
            if j != i:
                weight *= (t - xj) / (xi - xj)
        total += ys[i] * weight
    return total

x = [0, 1, 2, 3, 4]
y = [10, 13, 13, 17, 18]
print(interpolate(x[:3], y[:3], 1.5))
print(interpolate(x, y, 1.5))
