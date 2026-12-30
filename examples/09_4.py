from sympy import Matrix

A, D = Matrix([0, 0, 0]), Matrix([2, 1, 2])
u, v = Matrix([4, 0, 0]), Matrix([1, 3, 0])
N = u.cross(v)
if N.norm() == 0:
    raise ValueError("两条边不能确定唯一平面")
volume = N.dot(D - A)
print(volume, abs(volume) / N.norm())
