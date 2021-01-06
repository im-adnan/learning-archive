#include<stdio.h>

int main()
{
    int yr;
    printf("\nEnter the Year:\n");
    scanf("%d", &yr);

    if(yr % 4 == 0)
    { 
        printf("\nThis is a Leap Year\n");
    }   
    else if(yr % 100 == 0 && yr % 400 == 0 )
    {
        printf("\nThis is a Leap Year\n");
    }
    else
    {
        printf("\nThis is not a Leap Year\n");
    }
    return 0;   
}