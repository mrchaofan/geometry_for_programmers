def apply(matrix, point):
    (a, b), (c, d) = matrix
    x, y = point
    return a*x + b*y, c*x + d*y

rotate = ((0, -1), (1, 0))
stretch = ((2, 0), (0, 1))
p = (1, 1)
print(apply(rotate, apply(stretch, p)))
print(apply(stretch, apply(rotate, p)))
