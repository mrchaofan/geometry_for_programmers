from math import hypot, sqrt

h = sqrt(3) / 2
foci = [(1, 0), (-0.5, h), (-0.5, -h)]

def button(x, y, threshold):
    product = 1
    for a, b in foci:
        product *= hypot(x-a, y-b)
    return product - threshold

for j in range(13, -14, -1):
    row = [button(i/20, j/10, 1.6) for i in range(-30, 31)]
    print(''.join('#' if value <= 0 else ' ' for value in row))
