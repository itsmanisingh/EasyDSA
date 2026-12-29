import math

def smallest_element():
    arr = [10, 5, 25, 8, 15]
    smallest_value = math.inf

    for num in arr:
        if num < smallest_value:
            smallest_value = num
    print(smallest_value)

smallest_element()

# import math

# def smallest_element():
#     arr = [10, 5, 25, 8, 15]
#     smallest_value = math.inf

#     for i in range(len(arr)):
#         if arr[i] < smallest_value:
#             smallest_value = arr[i]
            
#     return smallest_value

# print(smallest_element())
