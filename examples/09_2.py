from sympy import Matrix

u, v = Matrix([4, 0, 0]), Matrix([1, 3, 0])
N = u.cross(v)
if N.norm() == 0:
    raise ValueError("三个角共线或重合")
print(list(N), N.norm() / 2, list(N / N.norm()))
