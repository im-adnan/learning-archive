#include<stdio.h>

int main()
{
    int n, sum;
    scanf("Enter the no %d",&n);
    for(int counter=1; counter<n;counter++)
    {
        sum=sum+counter;
    }
    printf("The sum is %d",sum);
    return 0;

}