#include<stdio.h>

int main()
{
    float c,f;
    printf("Enter the temprature in celcius:\n");
    scanf("%f",&c);
    f=(c*9/5)+32;
    printf("the temprature in farenheit %f\n",f);
 
    return 0;
}