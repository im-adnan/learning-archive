#include<stdio.h>
int main()
    {
        //declaring variables
        int a,l,b;
        //prompt for first value
        printf("Enter The First values\n");
        scanf("%d",&l);
        //prompt for second value
        printf("Enter The Second values\n");
        scanf("%d",&b);
        //formula for rectangle area
        a=(l*b);
        //displaying results from formula
        printf("Area of rectangle is %d",a);
        return 0;
    }