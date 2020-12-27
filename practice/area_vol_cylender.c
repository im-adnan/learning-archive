#include<stdio.h>

int main()
{
    int r,h;
    float a,v, pi=3.14;

    printf("Enter the first no:\n");
    scanf("%d",&r);
    printf("Enter the Second no:\n");
    scanf("%d",&h);
    a=pi*r*r;
    v=pi*r*r*h;
    printf("the Area of cylender %f\n",a);
    printf("the volume of cylender %f\n",v);
    return 0;
    
}