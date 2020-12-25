#include<stdio.h>
int main()
{
    int array[10],minimum,c,location=1;
    printf("Enter 10 Integers\n");
    for(c=0;c<10;c++)
        scanf("%d",&array[c]);
        minimum=array[0];
        for(c=1;c<10;c++)
            {
            if(array[c]<minimum)
                {
                minimum=array[c];
                location=c+1;
                }
            }
            printf("Minimum element is present at location %d and its value is %d \n",location,minimum);
            return 0;
}
