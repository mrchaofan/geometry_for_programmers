from math import ceil, floor

def gray_at(img, x, y, r=2):
    total = weight = 0.0
    for j in range(max(0, ceil(y-r)), min(len(img), floor(y+r)+1)):
        lo = max(0, ceil(x-r))
        hi = min(len(img[j]), floor(x+r)+1)
        for i in range(lo, hi):
            d2 = (i-x)**2 + (j-y)**2
            if d2 == 0:
                return img[j][i]
            if d2 < r*r:
                w = (1-d2/(r*r))**2 / d2
                total += w * img[j][i]
                weight += w
    if not weight:
        raise ValueError("覆盖范围内没有样本")
    return total / weight

image = [[0, 200], [0, 200]]
print([round(gray_at(image, x, 0.5)) for x in (0.5, 0.75, 1)])
