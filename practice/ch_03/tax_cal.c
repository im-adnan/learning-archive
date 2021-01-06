#include<stdio.h>
int main()
{       
    float tax = 0, income;
    printf("\nEnter Your income\n");
    scanf("%f", & income);
    if(income >= 250000 && income < 500000)
    {
        tax = tax + 0.05 * income;
    }
    else if(income >= 500000 && income < 1000000)
    {
        tax = tax + 0.2 * income;
    }
    else if(income >= 1000000)
    {
        tax = tax + 0.3 * income;
    }
    printf("Your net income tax to be paid is: %f\n", tax);
    return 0;
}