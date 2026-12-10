# Write a Python function most_urgent(tickets, n) that does the same thing: 
#returns the n tickets with the lowest priority, 
#without changing the original list. Use this data:
# python
tickets = [
    {"id": 1, "priority": 3},
    {"id": 2, "priority": 1},
    {"id": 3, "priority": 2},
]

def most_urgent(tickets, n):
    #Copy from array
    copy_array = [*tickets]
    #Sort copied array by priority
    by_price = sorted(copy_array, key=lambda x: x["priority"])
    
    #Return sliced values 
    return by_price[0:n]
    
print(most_urgent(tickets,2))



tickets = [
    {"id": 1, "priority": 3},
    {"id": 2, "priority": 1},
    {"id": 3, "priority": 2},
    {"id": 4, "priority": 5},
    {"id": 5, "priority": 1},
]


tickets = [
    {"id": 1, "priority": 3},
    {"id": 2, "priority": 1},
    {"id": 3, "priority": 2},
    {"id": 4, "priority": 5},
    {"id": 5, "priority": 1},
]

# 1. Tied priorities (priority 1 appears twice)
print("Ties (n=3):", most_urgent(tickets, 3))

# 2. n larger than list length (safe slice in Python)
print("n > len:", most_urgent(tickets, 10))

# 3. n is 0
print("n = 0:", most_urgent(tickets, 0))

# 4. Negative n (by_price[0:-1] drops the last item instead of returning [])
print("n = -1:", most_urgent(tickets, -1))

# 5. Original list unchanged
before = [dict(t) for t in tickets]
most_urgent(tickets, 2)
print("Unmutated:", tickets == before)