def secondLargestNumber():
    arr = [10, 10, 5, 8]
    largest = arr[0]
    secondLargest = -1

    for num in arr:
        if num > largest:
            secondLargest = largest
            largest = num
        elif largest != num and secondLargest < num:
            secondLargest = num
        
    print(secondLargest)
    print(largest)

secondLargestNumber()