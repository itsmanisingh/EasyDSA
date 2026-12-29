def largestElement():
    arr = [10, 5, 25, 8, 15]
    largestValue = arr[0]

    for num in arr:
        if(num > largestValue):
            largestValue = num

    print(largestValue)

largestElement()