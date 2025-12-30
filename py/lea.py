from Crypto.Util.number import long_to_bytes
from math import isqrt
from decimal import Decimal, getcontext


    # 将m转换回字节序列，如果需要的话
flag = long_to_bytes(int(3.273390607896091870013189697E+150))

print(flag)