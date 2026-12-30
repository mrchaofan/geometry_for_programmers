from sympy import Matrix, sqrt

def measure(*edges):
    M = Matrix.hstack(*edges)
    return sqrt((M.T * M).det())

u, v, w = Matrix([4, 0, 0]), Matrix([1, 3, 0]), Matrix([2, 1, 2])
print(measure(u), measure(u, v), measure(u, v, w))
print(measure(u, v, u + v))
