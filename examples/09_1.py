from sympy import Matrix
from math import acos, degrees

n = Matrix([0, 0, 1])
L = Matrix([3, 0, 4])
if L.norm() == 0:
    raise ValueError("需要一个非零光源方向")
c = n.dot(L / L.norm())
angle = degrees(acos(max(-1, min(1, float(c)))))
print(c, round(angle, 2), max(0, float(c)))
