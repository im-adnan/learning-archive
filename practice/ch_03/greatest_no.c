#include<stdio.h>

int main()
{
    int a,b,c,d;
    printf("Enter Four Numbers One by One:\n");
    scanf("%d\n%d\n%d\n%d", &a,&b,&c,&d);
    
    if(a > b && a > c && a > d)
    {
        printf("\nFirst is bigger\n");
    }
    else if(b > a && b > c && b > d)
    {
        printf("\nSecond is bigger\n");
    }
    else if(c > a && c > b && c > d)
    {
        printf("\nThird is bigger\n");
    }
    else if(d > a && d > c && d > b)
    {
        printf("\nFourth is bigger\n");
    }
}