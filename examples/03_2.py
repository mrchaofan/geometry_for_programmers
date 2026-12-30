def read_position(b1, b2):
    q1 = b1
    q2 = b2 - 0.5 * q1
    y = q2 / 1.5
    x = (q1 - y) / 2
    return x, y

for readings in [(8, 7), (9, 6)]:
    print(read_position(*readings))
