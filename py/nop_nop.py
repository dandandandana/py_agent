n,m=input().split()
t = int(input())
size = int(n)*int(m)
nums = []
size1 = 0
for i in range(t):
    r1,r2,c1,c2=map(int,input().split())
    nums.append((r1,r2,c1,c2))
for i in range(t):
    size1 += (nums[i][1]-nums[i][0]+1)*(nums[i][3]-nums[i][2]+1)
    for j in range(i):
        s_over = max(0,max(0,(min(0,nums[i][2],nums[j][2])-max(0,nums[i][2],nums[j][2])))
        y_over = max(0,min(0,nums[i][3],nums[j][3]))-max(0,min(0,nums[i][3],nums[j][3]))+1
        size1 -= max(0,s_over*y_over)


print(size-size1)