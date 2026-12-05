import os
from typing import List

@dataclass
class Point:
    """A point."""
    x: int = 0

def area(r: float) -> float:
    # comment
    if r < 0:
        raise ValueError(f"bad {r!r}\n")
    return 3.14 * r ** 2 + 0x1F + 0b10 + 1e-3

print(len([1, 2]), None, True, 'c', self.x)
