from statistics import mean

x = [0, 1, 2, 3, 4]
y = [10, 13, 13, 17, 18]
u, v = mean(x), mean(y)
spread = sum((t - u)**2 for t in x)
if spread == 0:
    raise ValueError("需要至少两个不同的时刻")
m = sum((t - u)*(h - v) for t, h in zip(x, y)) / spread
b = v - m*u
res = [h - (b + m*t) for t, h in zip(x, y)]
print(round(m, 3), round(b, 3), round(sum(r*r for r in res), 3))
